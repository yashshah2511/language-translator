from fastapi import APIRouter, HTTPException

from app.schemas.translation import TranslateRequest
from app.services.helsinki_translator import translator_service

router = APIRouter(prefix="/translate", tags=["Translation"])


@router.post("")
def translate_text(payload: TranslateRequest):
    result = translator_service.translate(
        text=payload.text,
        lang_pair=payload.lang_pair,
        source_lang=payload.source_lang,
        target_lang=payload.target_lang
    )

    if "error" in result:
        raise HTTPException(status_code=400, detail=result)

    return result