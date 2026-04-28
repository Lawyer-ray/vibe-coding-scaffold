import jwt
from fastapi import Depends
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import settings
from app.core.exceptions import ForbiddenException, UnauthorizedException
from app.database import get_db
from app.models.user import User
from app.services.auth_service import AuthService

oauth2_scheme = OAuth2PasswordBearer(tokenUrl=f"{settings.API_V1_PREFIX}/auth/login")


async def get_current_user(token: str = Depends(oauth2_scheme), db: AsyncSession = Depends(get_db)) -> User:
    """获取当前登录用户"""
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        user_id = payload.get("sub")
        if user_id is None:
            raise UnauthorizedException("无效的认证信息")
        user_id = int(user_id)
    except jwt.ExpiredSignatureError:
        raise UnauthorizedException("登录已过期，请重新登录")
    except jwt.InvalidTokenError:
        raise UnauthorizedException("无效的认证信息")

    service = AuthService(db)
    user = await service.get_by_id(user_id)
    if not user:
        raise UnauthorizedException("用户不存在")
    if not user.is_active:
        raise UnauthorizedException("账号已被禁用")
    return user


async def get_admin_user(current_user: User = Depends(get_current_user)) -> User:
    """要求管理员权限"""
    if current_user.role != "admin":
        raise ForbiddenException("需要管理员权限")
    return current_user


async def get_optional_user(
    token: str | None = Depends(oauth2_scheme), db: AsyncSession = Depends(get_db)
) -> User | None:
    """可选认证：有 token 返回用户，没有返回 None"""
    if not token:
        return None
    try:
        return await get_current_user(token, db)
    except UnauthorizedException:
        return None
