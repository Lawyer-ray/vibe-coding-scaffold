import warnings

from pydantic_settings import BaseSettings

_DEFAULT_SECRET = "change-me-in-production-use-a-random-64-char-string"


class Settings(BaseSettings):
    DATABASE_URL: str = "sqlite+aiosqlite:///./game.db"
    CORS_ORIGINS: list[str] = ["http://localhost:5173", "http://127.0.0.1:5173"]
    API_V1_PREFIX: str = "/api/v1"

    # JWT
    SECRET_KEY: str = _DEFAULT_SECRET
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30  # 短期 access token
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7  # 长期 refresh token

    # 文件上传
    UPLOAD_DIR: str = "uploads"
    MAX_UPLOAD_SIZE_MB: int = 10
    ALLOWED_UPLOAD_EXTENSIONS: set[str] = {
        ".jpg",
        ".jpeg",
        ".png",
        ".gif",
        ".webp",
        ".svg",
        ".pdf",
        ".txt",
        ".md",
        ".json",
        ".csv",
    }

    model_config = {"env_file": ".env", "extra": "ignore"}

    def model_post_init(self, __context) -> None:
        if self.SECRET_KEY == _DEFAULT_SECRET:
            warnings.warn(
                "\n⚠️  SECRET_KEY 仍为默认值！生产环境请设置强随机密钥，否则 JWT 可被伪造。\n"
                "   在 .env 中设置: SECRET_KEY=<your-random-64-char-string>",
                stacklevel=1,
            )


settings = Settings()
