from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import init_db
from .routes import namespaces, agents, memory, events


@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db()
    yield


app = FastAPI(
    title="Eion: Shared Memory for Multi-Agent Systems",
    description="Namespace-scoped KV store with agent identity, versioning, and real-time WS events.",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "https://*.vercel.app",
        "*",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(namespaces.router)
app.include_router(agents.router)
app.include_router(memory.router)
app.include_router(events.router)


@app.get("/", tags=["health"])
async def health():
    return {"status": "ok", "service": "Eion Shared Memory API", "version": "1.0.0"}
