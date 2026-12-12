from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str = "sqlite:///./auditiq.db"
    SECRET_KEY: str = "dev-only-change-me"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    ANTHROPIC_API_KEY: str = ""
    LLM_MODEL: str = "claude-sonnet-4-5"
    CHROMA_DIR: str = "./chroma_store"
    UPLOAD_DIR: str = "./uploads"
    class Config:
        env_file = ".env"

settings = Settings()
