"""
@file schemas.py
@brief Pydantic-схемы запросов API.

Описывают структуру JSON, принимаемого эндпоинтами статистики.
"""
from enum import IntEnum, Enum
from pydantic import BaseModel
from typing import List,Union

class WherePlayed(IntEnum):
    HOME = 1
    AWAY = 2
    ALL = 3


class HowShow(IntEnum):
    AVG = 1
    MIN = 2
    MAX = 3


class StatName(str, Enum):
    SHOTS = "shots"
    SHOTS_ON_GOAL = "shots_on_goal"
    OFFSIDES = "offsides"
    CORNERS = "corners"
    YELLOW_CARDS = "yellow_cards"
    RED_CARDS = "red_cards"
    POSSESSION = "possession"
class CompareResult(IntEnum):
    TEAM1 = 0
    TEAM2 = 1
    DRAW = 3

## @brief Параметры запроса агрегированной статистики одной команды.
class Team(BaseModel):
    ## @brief Идентификатор команды.
    team_id: int
    ## @brief Количество последних матчей для анализа.
    matches_count: int
    ## @brief Место игры: 1 — дома, 2 — в гостях, 3 — все.
    where_played: WherePlayed
    ## @brief Тип агрегации: 1 — среднее, 2 — минимум, 3 — максимум.
    how_show: HowShow
    ## @brief Список метрик для расчёта.
    stats: List[Union[StatName, str]]


## @brief Параметры запроса тренда одной метрики команды.
class TeamTrend(BaseModel):
    ## @brief Идентификатор команды.
    team_id: int
    ## @brief Количество последних матчей.
    matches_count: int
    ## @brief Место игры: 1 — дома, 2 — в гостях, 3 — все.
    where_played: WherePlayed
    ## @brief Название метрики (одна).
    stats: Union[StatName, str]