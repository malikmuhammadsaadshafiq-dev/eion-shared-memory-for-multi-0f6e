from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from .database import get_db
from .models import Namespace

_bearer = HTTPBearer()


async def verify_namespace_token(
    ns: str,
    creds: HTTPAuthorizationCredentials = Depends(_bearer),
    db: AsyncSession = Depends(get_db),
) -> Namespace:
    result = await db.execute(select(Namespace).where(Namespace.name == ns))
    namespace = result.scalar_one_or_none()
    if not namespace:
        raise HTTPException(status_code=404, detail=f"Namespace '{ns}' not found")
    if namespace.owner_token != creds.credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid bearer token",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return namespace
