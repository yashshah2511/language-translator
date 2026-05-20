from fastapi import APIRouter

from app.api.v1.endpoints import translate, file_translate

api_router = APIRouter()

api_router.include_router(translate.router)
api_router.include_router(file_translate.router)