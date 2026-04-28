import jwt
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.deps import get_admin_user, get_current_user
from app.core.exceptions import BadRequestException, ConflictException, UnauthorizedException
from app.core.logging import get_logger
from app.database import get_db
from app.models.user import User
from app.schemas.auth import Token, UserLogin, UserRegister, UserResponse, RefreshTokenRequest
from app.services.auth_service import AuthService, create_access_token, create_refresh_token, decode_token

logger = get_logger(__name__)
router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=UserResponse, status_code=201)
async def register(data: UserRegister, db: AsyncSession = Depends(get_db)):
    """注册新用户"""
    service = AuthService(db)
    if await service.get_by_username(data.username):
        raise ConflictException("用户名已存在")
    if await service.get_by_email(data.email):
        raise ConflictException("邮箱已被注册")
    user = await service.register(data)
    logger.info("user_registered", username=user.username)
    return user


@router.post("/login", response_model=Token)
async def login(data: UserLogin, db: AsyncSession = Depends(get_db)):
    """登录获取 token"""
    service = AuthService(db)
    user = await service.authenticate(data.username, data.password)
    if not user:
        raise UnauthorizedException("用户名或密码错误")
    token_data = {"sub": str(user.id), "role": user.role}
    logger.info("user_login", username=user.username)
    return Token(
        access_token=create_access_token(data=token_data),
        refresh_token=create_refresh_token(data=token_data),
    )


@router.post("/refresh", response_model=Token)
async def refresh_token(data: RefreshTokenRequest, db: AsyncSession = Depends(get_db)):
    """使用 refresh token 换取新的 token 对"""
    try:
        payload = decode_token(data.refresh_token)
    except jwt.ExpiredSignatureError:
        raise UnauthorizedException("Refresh token 已过期，请重新登录")
    except jwt.InvalidTokenError:
        raise UnauthorizedException("无效的 refresh token")

    if payload.get("type") != "refresh":
        raise BadRequestException("不是有效的 refresh token")

    user_id = payload.get("sub")
    if not user_id:
        raise UnauthorizedException("无效的认证信息")

    service = AuthService(db)
    user = await service.get_by_id(int(user_id))
    if not user or not user.is_active:
        raise UnauthorizedException("用户不存在或已被禁用")

    token_data = {"sub": str(user.id), "role": user.role}
    logger.info("token_refreshed", user_id=user.id)
    return Token(
        access_token=create_access_token(data=token_data),
        refresh_token=create_refresh_token(data=token_data),
    )


@router.get("/me", response_model=UserResponse)
async def get_me(current_user: User = Depends(get_current_user)):
    """获取当前用户信息"""
    return current_user


@router.post("/admin/register", response_model=UserResponse, status_code=201)
async def register_admin(
    data: UserRegister,
    db: AsyncSession = Depends(get_db),
    _admin: User = Depends(get_admin_user),
):
    """管理员注册管理员账号（需要管理员权限）"""
    service = AuthService(db)
    if await service.get_by_username(data.username):
        raise ConflictException("用户名已存在")
    if await service.get_by_email(data.email):
        raise ConflictException("邮箱已被注册")
    user = await service.register_admin(data)
    logger.info("admin_registered", username=user.username, by=_admin.username)
    return user
