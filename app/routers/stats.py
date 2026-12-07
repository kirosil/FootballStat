"""
@file stats.py
@brief HTTP-эндпоинты для аналитики статистики.

Предоставляет три POST-эндпоинта: статистика команды, сравнение
двух команд и тренд метрики. Все эндпоинты возвращают JSON.
"""

from app import schemas, config, crud
from fastapi import APIRouter, Request
from fastapi.params import Depends
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi import HTTPException, status
router = APIRouter()



@router.post("/stats/team")
async def get_team_stats(request: Request, team: schemas.Team,
                   session: AsyncSession = Depends(config.get_session)):
    """
    @brief Возвращает агрегированную статистику одной команды.

    @param request Объект запроса FastAPI.
    @param team Параметры запроса (см. schemas.Team).
    @param session Сессия БД (dependency).
    @return list[float] Список агрегированных значений метрик.
    """
    if (team.matches_count==0):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Необходимо выбрать хотя бы 1 матч")
    if (team.matches_count>38):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Необходимо выбрать не более 38 матчей")
    if (len(team.stats)==0):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Необходимо выбрать метрику")
    stats = await crud.get_team_stats(team, session)
    return stats


@router.post("/stats/compare")
async def compare_teams_stats(team: schemas.Team, team2: schemas.Team,
                        session: AsyncSession = Depends(config.get_session)):
    """
    @brief Сравнивает статистику двух команд.

    @param team Параметры первой команды.
    @param team2 Параметры второй команды.
    @param session Сессия БД (dependency).
    @return tuple[list, list, list] Победители по метрикам и значения
            статистики каждой команды.
    """
    if (team.matches_count==0):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Необходимо выбрать хотя бы 1 матч")
    if (team2.matches_count==0):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Необходимо выбрать хотя бы 1 матч")
    if (team.matches_count>38):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Необходимо выбрать не более 38 матчей")
    if (team2.matches_count>38):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Необходимо выбрать не более 38 матчей")
    if (len(team.stats)==0 or len(team2.stats)==0):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Необходимо выбрать метрику")
    compare=await crud.compare_teams_stats(team, team2, session)
    res1=await crud.get_team_stats(team, session)
    res2=await crud.get_team_stats(team2, session)
    return (compare, res1, res2)


@router.post("/stats/trend")
async def get_team_trend(team: schemas.TeamTrend,
                   session: AsyncSession = Depends(config.get_session)):
    """
    @brief Возвращает тренд выбранной метрики команды по матчам.

    @param team Параметры запроса (см. schemas.TeamTrend).
    @param session Сессия БД (dependency).
    @return tuple[list[float], list[str]] Значения метрики и имена соперников.
    """
    if (team.matches_count==0):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Необходимо выбрать хотя бы 1 матч")
    if (team.matches_count>38):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Необходимо выбрать не более 38 матчей")
    try:
        team.stats = schemas.StatName(team.stats)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Необходимо выбрать метрику"
        )
    result= await crud.get_team_trend(team, session)
    return result
