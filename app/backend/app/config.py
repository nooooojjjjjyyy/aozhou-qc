from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    database_url: str = "sqlite+aiosqlite:///./aozhou_qc.db"
    jwt_secret: str = "dev-secret-change-in-production"
    jwt_algorithm: str = "HS256"
    jwt_expire_minutes: int = 60 * 24
    upload_dir: str = "/tmp/aozhou-uploads"

    model_config = {"env_file": ".env", "env_file_encoding": "utf-8"}

settings = Settings()
