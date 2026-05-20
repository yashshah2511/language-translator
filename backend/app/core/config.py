from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    APP_NAME: str = "Translator API"
    APP_VERSION: str = "1.0.0"
    ENVIRONMENT: str = "development"

    HF_TOKEN: str | None = None

    class Config:
        env_file = ".env"


settings = Settings()