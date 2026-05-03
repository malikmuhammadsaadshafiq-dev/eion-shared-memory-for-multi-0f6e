import secrets
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..database import get_db
from ..models import Namespace
from ..schemas import NamespaceCreate, NamespaceOut

router = APIRouter(prefix="/api/namespaces", tags=["namespaces"])


@router.post("", response_model=NamespaceOut, status_code=201)
async def create_namespace(body: NamespaceCreate, db: AsyncSession = Depends(get_db)):
    existing = await db.execute(select(Namespace).where(Namespace.name == body.name))
    if existing.scalar_one_or_none():
        raise HTTPException(status_code=409, detail="Namespace already exists")
    ns = Namespace(name=body.name, owner_token=secrets.token_urlsafe(32))
    db.add(ns)
    await db.commit()
    await db.refresh(ns)
    return ns


@router.get("", response_model=list[NamespaceOut])
async def list_namespaces(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Namespace))
    return result.scalars().all()
