from fastapi import UploadFile
from PyPDF2 import PdfReader


async def read_uploaded_file(file: UploadFile) -> str:
    filename = file.filename.lower()

    if filename.endswith(".txt"):
        content = await file.read()
        return content.decode("utf-8")

    if filename.endswith(".pdf"):
        reader = PdfReader(file.file)

        text = ""

        for page in reader.pages:
            text += page.extract_text() or ""

        return text

    raise ValueError("Unsupported file type. Only .txt and .pdf are allowed.")


def split_text(text: str, max_len: int = 250) -> list[str]:
    text = text.strip()

    if not text:
        return []

    chunks = []

    for i in range(0, len(text), max_len):
        chunk = text[i:i + max_len].strip()

        if chunk:
            chunks.append(chunk)

    return chunks