from pydantic import BaseModel, Field
from typing import Optional


class TranslateRequest(BaseModel):
    text: str = Field(..., min_length=1)

    # Option 1: direct pair
    lang_pair: Optional[str] = None

    # Option 2: source + target
    source_lang: Optional[str] = None
    target_lang: Optional[str] = "hi"


class TranslateResponse(BaseModel):
    translated_text: str
    detected_language: str
    source_lang: str
    target_lang: str
    lang_pair: str
    model: str
    provider: str