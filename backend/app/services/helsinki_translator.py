import logging
import traceback
from typing import Any

from huggingface_hub import InferenceClient
from langdetect import detect

from app.core.config import settings
from app.utils.language_map import LANGUAGE_MODELS, SUPPORTED_LANGUAGES


logger = logging.getLogger(__name__)


class HelsinkiTranslator:
    def __init__(self):
        print(settings.HF_TOKEN)
        if not settings.HF_TOKEN:
            
            logger.warning("HF_TOKEN is missing. Hugging Face API may fail or be rate-limited.")
        else:
            logger.info("HF_TOKEN loaded successfully.")

        self.client = InferenceClient(
            token=settings.HF_TOKEN,
            timeout=180
        )

    def detect_language(self, text: str) -> str:
        try:
            if len(text.strip()) < 3:
                return "en"

            detected = detect(text)

            if detected not in SUPPORTED_LANGUAGES:
                logger.warning("Unsupported detected language '%s'. Falling back to English.", detected)
                return "en"

            return detected

        except Exception as e:
            logger.exception("Language detection failed: %r", e)
            return "en"

    def build_lang_pair(
        self,
        text: str,
        lang_pair: str | None = None,
        source_lang: str | None = None,
        target_lang: str | None = "hi"
    ):
        if lang_pair:
            if "-" not in lang_pair:
                return None, None, None, "Invalid lang_pair format. Example: en-hi"

            source_lang, target_lang = lang_pair.split("-", 1)
            return lang_pair, source_lang, target_lang, None

        if source_lang is None:
            source_lang = self.detect_language(text)

        if not target_lang:
            target_lang = "hi"

        lang_pair = f"{source_lang}-{target_lang}"

        return lang_pair, source_lang, target_lang, None

    def extract_translation_text(self, response: Any) -> str | None:
        logger.info("Raw HF response type: %s", type(response))
        logger.info("Raw HF response: %r", response)

        if isinstance(response, str):
            return response

        if isinstance(response, dict):
            return (
                response.get("translation_text")
                or response.get("generated_text")
                or response.get("text")
            )

        if isinstance(response, list) and response:
            first_item = response[0]

            if isinstance(first_item, dict):
                return (
                    first_item.get("translation_text")
                    or first_item.get("generated_text")
                    or first_item.get("text")
                )

        translation_text = getattr(response, "translation_text", None)

        if translation_text:
            return translation_text

        return None

    def translate(
        self,
        text: str,
        lang_pair: str | None = None,
        source_lang: str | None = None,
        target_lang: str | None = "hi"
    ):
        logger.info("========== Helsinki translation started ==========")
        logger.info("Input text: %r", text)
        logger.info("Input lang_pair: %s", lang_pair)
        logger.info("Input source_lang: %s", source_lang)
        logger.info("Input target_lang: %s", target_lang)

        if not text.strip():
            return {"error": "Text is required"}

        lang_pair, source_lang, target_lang, pair_error = self.build_lang_pair(
            text=text,
            lang_pair=lang_pair,
            source_lang=source_lang,
            target_lang=target_lang
        )

        if pair_error:
            logger.error(pair_error)
            return {"error": pair_error}

        logger.info("Final lang_pair: %s", lang_pair)

        model_name = LANGUAGE_MODELS.get(lang_pair)

        if not model_name:
            logger.error("Unsupported language pair: %s", lang_pair)

            return {
                "error": f"Unsupported language pair: {lang_pair}",
                "supported_pairs": list(LANGUAGE_MODELS.keys())
            }

        logger.info("Selected model: %s", model_name)

        try:
            logger.info("Calling Hugging Face Inference API...")

            response = self.client.translation(
                text=text,
                model=model_name
            )

            translated_text = self.extract_translation_text(response)

            if not translated_text:
                logger.error("Could not extract translated text from response.")
                return {
                    "error": "Translation response received but output text could not be extracted.",
                    "raw_response": repr(response),
                    "model": model_name
                }

            logger.info("Translation successful.")
            logger.info("Translated text: %r", translated_text)

            return {
                "translated_text": translated_text,
                "detected_language": source_lang,
                "source_lang": source_lang,
                "target_lang": target_lang,
                "lang_pair": lang_pair,
                "model": model_name,
                "provider": "huggingface_inference_api"
            }

        except Exception as e:
            logger.error("Hugging Face Inference API failed.")
            logger.error("Exception type: %s", type(e).__name__)
            logger.error("Exception str: %s", str(e))
            logger.error("Exception repr: %r", e)
            logger.error("Full traceback:\n%s", traceback.format_exc())

            return {
                "error": "Translation failed from Hugging Face Inference API",
                "exception_type": type(e).__name__,
                "exception_message": str(e),
                "exception_repr": repr(e),
                "model": model_name,
                "lang_pair": lang_pair
            }


translator_service = HelsinkiTranslator()