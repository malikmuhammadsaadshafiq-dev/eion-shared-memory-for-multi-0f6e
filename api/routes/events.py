import json
from typing import Optional
from fastapi import APIRouter, Depends, WebSocket, WebSocketDisconnect, Query
from sqlalchemy import select, desc
from sqlalchemy.ext.asyncio import AsyncSession
from ..database import get_db, AsyncSessionLocal
from ..models import Event, Namespace
from ..schemas import EventOut
from ..auth import verify_namespace_token
from ..ws_manager import manager

router = APIRouter(tags=["events"])


@router.get("/api/namespaces/{ns}/events", response_model=list[EventOut])
async def list_events(
    ns: str,
    limit: int = Query(50, ge=1, le=500),
    namespace: Namespace = Depends(verify_namespace_token),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Event)
        .where(Event.namespace_id == namespace.id)
        .order_by(desc(Event.created_at))
        .limit(limit)
    )
    return [
        EventOut(id=e.id, agent_id=e.agent_id, type=e.type,
                 payload=json.loads(e.payload_json), created_at=e.created_at)
        for e in result.scalars().all()
    ]


@router.websocket("/ws/namespaces/{ns}")
async def ws_namespace(
    ns: str,
    ws: WebSocket,
    token: Optional[str] = Query(None),
):
    """Subscribe to real-time memory events for a namespace.
    Pass ?token=<owner_token> as a query param (Bearer header not supported on WS).
    """
    async with AsyncSessionLocal() as db:
        result = await db.execute(select(Namespace).where(Namespace.name == ns))
        namespace = result.scalar_one_or_none()

    if not namespace:
        await ws.close(code=4004)
        return
    if token != namespace.owner_token:
        await ws.close(code=4001)
        return

    await manager.connect(ns, ws)
    try:
        while True:
            await ws.receive_text()   # keep-alive; clients may send pings
    except WebSocketDisconnect:
        manager.disconnect(ns, ws)
