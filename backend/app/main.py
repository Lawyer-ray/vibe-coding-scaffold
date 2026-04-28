import warnings
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded

from app.config import settings
from app.core.exceptions import register_exception_handlers
from app.core.logging import get_logger, setup_logging
from app.core.rate_limit import limiter
from app.database import async_session, init_db
from app.routers import auth, health, items, upload

# 初始化日志（必须在最前）
setup_logging()
logger = get_logger(__name__)

# 抑制 SECRET_KEY 默认值警告（仅开发环境）
if settings.SECRET_KEY == "change-me-in-production-use-a-random-64-char-string":
    warnings.filterwarnings("ignore", message=".*SECRET_KEY.*", category=UserWarning)

# 确保上传目录存在（模块加载时就需要，因为 StaticFiles mount 在 lifespan 之前）
Path(settings.UPLOAD_DIR).mkdir(exist_ok=True)


@asynccontextmanager
async def lifespan(app: FastAPI):
    # 建表（确保所有 model 都被 import）
    import app.models  # noqa: F401
    await init_db()

    # 自动创建默认管理员
    from app.schemas.auth import UserRegister
    from app.services.auth_service import AuthService

    async with async_session() as session:
        service = AuthService(session)
        if not await service.get_by_username("admin"):
            await service.register_admin(
                UserRegister(username="admin", email="admin@example.com", password="admin123")
            )
            logger.info("default_admin_created")

    # 确保上传目录存在
    Path(settings.UPLOAD_DIR).mkdir(exist_ok=True)

    logger.info("app_started", version="0.1.0")
    yield
    logger.info("app_shutdown")


app = FastAPI(
    title="Vibe Coding Game API",
    version="0.1.0",
    lifespan=lifespan,
)

# Rate Limiting
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

register_exception_handlers(app)

# 静态文件（上传目录）
app.mount("/uploads", StaticFiles(directory=settings.UPLOAD_DIR), name="uploads")

# 路由
app.include_router(health.router, prefix=settings.API_V1_PREFIX)
app.include_router(auth.router, prefix=settings.API_V1_PREFIX)
app.include_router(items.router, prefix=settings.API_V1_PREFIX)
app.include_router(upload.router, prefix=settings.API_V1_PREFIX)
