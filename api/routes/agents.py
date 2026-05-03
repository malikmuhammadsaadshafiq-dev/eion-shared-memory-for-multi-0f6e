from datetime import datetime
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..database import get_db
from ..models import Agent, Namespace
from ..schemas import AgentRegister, AgentOut
from ..auth import verify_namespace_token

router = APIRouter(prefix="/api/namespaces", tags=["agents"])


@router.post("/{ns}/agents/register", response_model=AgentOut, status_code=201)
async def register_agent(
    ns: str,
    body: AgentRegister,
    namespace: Namespace = Depends(verify_namespace_token),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Agent).where(
            Agent.namespace_id == namespace.id,
            Agent.name == body.name,
        )
    )
    agent = result.scalar_one_or_none()
    if agent:
        # upsert: refresh last_seen
        agent.last_seen = datetime.utcnow()
    else:
        agent = Agent(namespace_id=namespace.id, name=body.name)
        db.add(agent)
    await db.commit()
    await db.refresh(agent)
    return agent
