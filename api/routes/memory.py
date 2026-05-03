import json
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..database import get_db
from ..models import MemoryEntry, Event, Namespace
from ..schemas import MemoryWrite, MemoryOut
from ..auth import verify_namespace_token
from ..ws_manager import manager

router = APIRouter(prefix="/api/namespaces", tags=["memory"])


def _to_out(entry: MemoryEntry) -> MemoryOut:
    return MemoryOut(
        id=entry.id, key=entry.key,
        value=json.loads(entry.value_json),
        owner_agent_id=entry.owner_agent_id,
        version=entry.version, updated_at=entry.updated_at,
    )


async def _record_event(db: AsyncSession, ns_id: str, agent_id, etype: str, payload: dict):
    ev = Event(namespace_id=ns_id, agent_id=agent_id, type=etype,
               payload_json=json.dumps(payload))
    db.add(ev)
    await db.commit()
    await manager.broadcast(ns_id, etype, payload)


@router.post("/{ns}/memory", response_model=MemoryOut)
async def write_memory(
    ns: str, body: MemoryWrite,
    namespace: Namespace = Depends(verify_namespace_token),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(MemoryEntry).where(
            MemoryEntry.namespace_id == namespace.id, MemoryEntry.key == body.key
        )
    )
    entry = result.scalar_one_or_none()
    if entry:
        # last-write-wins with version bump
        entry.value_json = json.dumps(body.value)
        entry.owner_agent_id = body.agent_id
        entry.version += 1
        entry.updated_at = datetime.utcnow()
    else:
        entry = MemoryEntry(
            namespace_id=namespace.id, key=body.key,
            value_json=json.dumps(body.value),
            owner_agent_id=body.agent_id, version=1,
        )
        db.add(entry)
    await db.commit()
    await db.refresh(entry)
    await _record_event(db, namespace.id, body.agent_id, "memory.write",
                        {"key": body.key, "version": entry.version, "agent_id": body.agent_id})
    return _to_out(entry)


@router.get("/{ns}/memory", response_model=list[MemoryOut])
async def list_memory(
    ns: str,
    namespace: Namespace = Depends(verify_namespace_token),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(MemoryEntry).where(MemoryEntry.namespace_id == namespace.id)
    )
    return [_to_out(e) for e in result.scalars().all()]


@router.get("/{ns}/memory/{key}", response_model=MemoryOut)
async def get_memory(
    ns: str, key: str,
    namespace: Namespace = Depends(verify_namespace_token),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(MemoryEntry).where(
            MemoryEntry.namespace_id == namespace.id, MemoryEntry.key == key
        )
    )
    entry = result.scalar_one_or_none()
    if not entry:
        raise HTTPException(status_code=404, detail=f"Key '{key}' not found")
    return _to_out(entry)


@router.delete("/{ns}/memory/{key}", status_code=204)
async def delete_memory(
    ns: str, key: str,
    namespace: Namespace = Depends(verify_namespace_token),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(MemoryEntry).where(
            MemoryEntry.namespace_id == namespace.id, MemoryEntry.key == key
        )
    )
    entry = result.scalar_one_or_none()
    if not entry:
        raise HTTPException(status_code=404, detail=f"Key '{key}' not found")
    await db.delete(entry)
    await db.commit()
    await _record_event(db, namespace.id, None, "memory.delete", {"key": key})
