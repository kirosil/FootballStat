"""
@file config.py
@brief Конфигурация подключения к базе данных и управление сессиями SQLAlchemy.

Модуль загружает переменные окружения из файла `.env`, создаёт
движок SQLAlchemy и предоставляет dependency-функцию для получения
сессии БД в обработчиках FastAPI.
"""

from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker
import os
from dotenv import load_dotenv

load_dotenv()

## @brief URL подключения к базе данных, полученный из переменной окружения DATABASE_URL.
db_key = os.getenv("DATABASE_URL")
if not db_key:
    raise RuntimeError("DATABASE_URL не задан")

## @brief Глобальный движок SQLAlchemy, созданный на основе DATABASE_URL.
engine = create_async_engine(db_key)

async_session = sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)
async def get_session():
    """
    @brief Dependency-функция FastAPI для получения сессии БД.

    Открывает сессию SQLAlchemy и гарантированно закрывает её
    после завершения обработки запроса.

    @yield Session Активная сессия SQLAlchemy.
    """
    async with async_session() as session:
        yield session