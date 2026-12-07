"""
@file crud.py
@brief Бизнес-логика запросов к базе данных.

Содержит функции получения списка команд, агрегированной статистики,
сравнения двух команд и построения тренда по матчам. Все функции
принимают активную сессию SQLAlchemy и не управляют её жизненным циклом.
"""

from sqlalchemy import select, func, and_, desc, ColumnElement
from sqlalchemy.ext.asyncio import AsyncSession
from app import models, schemas
from sqlalchemy import create_engine
from typing import Any

def get_base_query(team: schemas.Team, session: AsyncSession):
    help_request = (
        select(
            models.match_stats.team_id,
            models.match_stats.shots,
            models.match_stats.shots_on_goal,
            models.match_stats.offsides,
            models.match_stats.corners,
            models.match_stats.yellow_cards,
            models.match_stats.red_cards,
            models.match_stats.possession,
            models.matches.match_date,
            models.matches.home_team_id,
            models.matches.away_team_id,
        )
        .join(models.matches, models.match_stats.match_id == models.matches.id)
        .where(models.match_stats.team_id == team.team_id)
        .order_by(desc(models.matches.match_date))
    )
    return help_request

async def get_all_teams(session: AsyncSession):
    """
    @brief Возвращает словарь всех команд, участвующих хотя бы в одной лиге.

    @param session Активная сессия SQLAlchemy.
    @return dict[int, str] Словарь вида {id_команды: название}.
    """
    teams_name = {}
    request = (select(models.teams.id, models.teams.name)
               .join(models.team_leagues, models.teams.id == models.team_leagues.team_id)
               .group_by(models.teams.id, models.teams.name)
               .order_by(models.teams.id, models.teams.name))
    rows = (await session.execute(request)).all()
    return {team_id: name for team_id, name in rows}


async def get_team(session: AsyncSession, team_id: int):
    """
    @brief Возвращает название команды по её идентификатору.

    @param session Активная сессия SQLAlchemy.
    @param team_id Идентификатор команды.
    @return list[str] Список из одного элемента с названием команды
            (пустой список, если команда не найдена).
    """
    request = select(models.teams.name).where(models.teams.id == team_id)
    team_by_id = (await session.execute(request)).scalars().all()
    return team_by_id


async def get_team_stats(team: schemas.Team, session: AsyncSession):
    """
    @brief Вычисляет агрегированную статистику команды по выбранным метрикам.

    Учитываются последние `team.matches_count` матчей; при необходимости
    фильтруются только домашние или только гостевые игры.

    @param team Параметры запроса (см. schemas.Team).
    @param session Активная сессия SQLAlchemy.
    @return list[float] Список агрегированных значений в порядке метрик из `team.stats`.
    @throws UnboundLocalError Если в `team.stats` передана неизвестная метрика.
    """
    help_request = get_base_query(team, session)

    if team.where_played == schemas.WherePlayed.HOME:
        help_request = help_request.where(models.match_stats.is_home == True).limit(team.matches_count)
    if team.where_played == schemas.WherePlayed.AWAY:
        help_request = help_request.where(models.match_stats.is_home == False).limit(team.matches_count)
    if team.where_played == schemas.WherePlayed.ALL:
        help_request = help_request.limit(team.matches_count)
    help_table = help_request.subquery()
    res = []
    for stat in team.stats:
        match stat:
            case schemas.StatName.SHOTS:
                request = agg(help_table.c.shots, team.how_show)
            case schemas.StatName.SHOTS_ON_GOAL:
                request = agg(help_table.c.shots_on_goal, team.how_show)
            case schemas.StatName.OFFSIDES:
                request = agg(help_table.c.offsides, team.how_show)
            case schemas.StatName.CORNERS:
                request = agg(help_table.c.corners, team.how_show)
            case schemas.StatName.YELLOW_CARDS:
                request = agg(help_table.c.yellow_cards, team.how_show)
            case schemas.StatName.RED_CARDS:
                request = agg(help_table.c.red_cards, team.how_show)
            case schemas.StatName.POSSESSION:
                request = agg(help_table.c.possession, team.how_show)
            case _:
                raise ValueError("Значение не найдено")
        val = (await session.execute(request)).scalar()
        res.append(round(val, 1))
    return res


async def compare_teams_stats(team: schemas.Team, team2: schemas.Team, session: AsyncSession):
    """
    @brief Сравнивает агрегированные метрики двух команд.

    Для каждой метрики определяется, какая команда имеет большее значение.
    При равенстве возвращается `None`.

    @param team Параметры первой команды.
    @param team2 Параметры второй команды.
    @param session Активная сессия SQLAlchemy.
    @return list[Optional[int]] Список победителей (0, 1) в зависимоти о том какая из переданных команд победила
            по каждой метрике (или 3 при равенстве).
    """
    compare_res = []
    team1_res = await get_team_stats(team, session)
    team2_res = await get_team_stats(team2, session)

    for i in range(0, len(team.stats)):
        if team1_res[i] > team2_res[i]:
            compare_res.append(schemas.CompareResult.TEAM1)
        if team2_res[i] > team1_res[i]:
            compare_res.append(schemas.CompareResult.TEAM2)
        if team1_res[i] == team2_res[i]:
            compare_res.append(schemas.CompareResult.DRAW)
    return compare_res


async def get_team_trend(team: schemas.TeamTrend, session: AsyncSession):
    """
    @brief Строит тренд выбранной метрики команды по последним матчам.

    @param team Параметры запроса тренда (см. schemas.TeamTrend).
    @param session Активная сессия SQLAlchemy.
    @return tuple[list[float], list[str]] Кортеж из двух списков:
            значения метрики и названия команд-соперников.
    @throws UnboundLocalError Если передана неизвестная метрика.
    """
    help_request = get_base_query(team, session)

    opp_is_home = False
    opp_is_away = False

    if team.where_played == schemas.WherePlayed.HOME:
        help_request = help_request.where(models.match_stats.is_home == True).limit(team.matches_count)
        opp_is_away = True
    if team.where_played == schemas.WherePlayed.AWAY:
        help_request = help_request.where(models.match_stats.is_home == False).limit(team.matches_count)
        opp_is_home = True
    if team.where_played == schemas.WherePlayed.ALL:
        help_request = help_request.limit(team.matches_count)
    rows = (await session.execute(help_request)).all()

    opponent_ids = []
    for row in rows:
        if row.home_team_id == team.team_id:
            opponent_ids.append(row.away_team_id)
        else:
            opponent_ids.append(row.home_team_id)

    names_map = {}
    if opponent_ids:
        name_rows = (await session.execute(
            select(models.teams.id, models.teams.name).where(models.teams.id.in_(opponent_ids))
        )).all()
        names_map = {tid: name for tid, name in name_rows}

    stat_attr = team.stats.value
    values = [round(getattr(row, stat_attr), 1) for row in rows]

    team_names = [names_map.get(oid) for oid in opponent_ids]

    return values, team_names


def agg(col: ColumnElement[Any], how_show: int):
    """
    @brief Формирует SQL-запрос агрегации по колонке.

    @param col Колонка, к которой применяется агрегация.
    @param how_show Тип агрегации: 1 — avg, 2 — min, иначе — max.
    @return Select Скалярный SELECT-запрос.
    """
    if how_show == schemas.HowShow.AVG:
        request = select(func.avg(col))
    elif how_show == schemas.HowShow.MIN:
        request = select(func.min(col))
    else:
        request = select(func.max(col))
    return request
