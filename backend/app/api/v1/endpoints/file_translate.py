from fastapi import APIRouter, UploadFile, File, Form, HTTPException

from app.services.helsinki_translator import translator_service
from app.utils.file_reader import read_uploaded_file, split_text

router = APIRouter(prefix="/file", tags=["File Translation"])


@router.post("/upload-translate")
async def upload_translate(
    file: UploadFile = File(...),
    lang_pair: str | None = Form(None),
    source_lang: str | None = Form(None),
    target_lang: str = Form("hi")
):
    try:
        content = await read_uploaded_file(file)

        chunks = split_text(content)

        if not chunks:
            raise HTTPException(status_code=400, detail="File is empty")

        translated_chunks = []

        for chunk in chunks:
            result = translator_service.translate(
                text=chunk,
                lang_pair=lang_pair,
                source_lang=source_lang,
                target_lang=target_lang
            )

            if "error" in result:
                raise HTTPException(status_code=400, detail=result)

            translated_chunks.append(result["translated_text"])

        return {
            "filename": file.filename,
            "lang_pair": lang_pair,
            "source_lang": source_lang or "auto",
            "target_lang": target_lang,
            "total_chunks": len(chunks),
            "translated_text": "\n".join(translated_chunks)
        }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))