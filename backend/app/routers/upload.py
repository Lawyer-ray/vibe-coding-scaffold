import uuid
from pathlib import Path

import aiofiles
from fastapi import APIRouter, Depends, UploadFile, File as FastAPIFile

from app.config import settings
from app.core.deps import get_current_user
from app.core.exceptions import BadRequestException
from app.core.logging import get_logger
from app.models.user import User

logger = get_logger(__name__)
router = APIRouter(prefix="/upload", tags=["upload"])


@router.post("/", status_code=201)
async def upload_file(
    file: UploadFile = FastAPIFile(...),
    current_user: User = Depends(get_current_user),
):
    """上传文件（需登录）"""
    if not file.filename:
        raise BadRequestException("文件名不能为空")

    # 校验扩展名
    suffix = Path(file.filename).suffix.lower()
    if suffix not in settings.ALLOWED_UPLOAD_EXTENSIONS:
        raise BadRequestException(
            f"不支持的文件类型: {suffix}，允许: {', '.join(sorted(settings.ALLOWED_UPLOAD_EXTENSIONS))}"
        )

    # 校验大小
    content = await file.read()
    if len(content) > settings.MAX_UPLOAD_SIZE_MB * 1024 * 1024:
        raise BadRequestException(f"文件大小超过限制 ({settings.MAX_UPLOAD_SIZE_MB}MB)")

    # 保存文件
    upload_dir = Path(settings.UPLOAD_DIR)
    upload_dir.mkdir(exist_ok=True)

    file_id = uuid.uuid4().hex[:8]
    safe_name = f"{file_id}_{file.filename}"
    file_path = upload_dir / safe_name

    async with aiofiles.open(file_path, "wb") as f:
        await f.write(content)

    logger.info("file_uploaded", filename=file.filename, size=len(content), user_id=current_user.id)

    return {
        "filename": safe_name,
        "original_name": file.filename,
        "size": len(content),
        "url": f"/uploads/{safe_name}",
    }
