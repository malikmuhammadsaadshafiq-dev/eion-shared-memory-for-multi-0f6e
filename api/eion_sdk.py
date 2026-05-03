"""
Eion SDK — Python client for the Eion Shared Memory API.

Usage:
    from eion_sdk import EionClient, create_namespace

    # One-time namespace setup
    meta = await create_namespace("http://localhost:8000", "my-project")
    token = meta["owner_token"]

    # Per-agent usage
    client = EionClient("http://localhost:8000", "my-project", token)
    agent  = await client.register_agent("planner")
    await  client.write("plan", {"steps": [1, 2, 3]}, agent_id=agent["id"])
    value  = await client.read("plan")

    # Real-time events (requires: pip install websockets)
    await client.subscribe(lambda event: print(event))
"""
import json
from typing import Any, Callable, Optional
import httpx

try:
    import websockets
    _HAS_WS = True
except ImportError:
    _HAS_WS = False


class EionClient:
    def __init__(self, base_url: str, namespace: str, token: str) -> None:
        self.base_url = base_url.rstrip("/")
        self.namespace = namespace
        self._headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
        self._token = token

    def _url(self, path: str = "") -> str:
        return f"{self.base_url}/api/namespaces/{self.namespace}{path}"

    async def register_agent(self, name: str) -> dict:
        async with httpx.AsyncClient() as c:
            r = await c.post(self._url("/agents/register"), json={"name": name},
                             headers=self._headers)
            r.raise_for_status()
            return r.json()

    async def write(self, key: str, value: Any, agent_id: Optional[str] = None,
                    expected_version: Optional[int] = None) -> dict:
        payload = {"key": key, "value": value, "agent_id": agent_id,
                   "expected_version": expected_version}
        async with httpx.AsyncClient() as c:
            r = await c.post(self._url("/memory"), json=payload, headers=self._headers)
            r.raise_for_status()
            return r.json()

    async def read(self, key: str) -> Any:
        async with httpx.AsyncClient() as c:
            r = await c.get(self._url(f"/memory/{key}"), headers=self._headers)
            r.raise_for_status()
            return r.json()["value"]

    async def list_keys(self) -> list[dict]:
        async with httpx.AsyncClient() as c:
            r = await c.get(self._url("/memory"), headers=self._headers)
            r.raise_for_status()
            return r.json()

    async def delete(self, key: str) -> None:
        async with httpx.AsyncClient() as c:
            r = await c.delete(self._url(f"/memory/{key}"), headers=self._headers)
            r.raise_for_status()

    async def events(self, limit: int = 50) -> list[dict]:
        async with httpx.AsyncClient() as c:
            r = await c.get(self._url("/events"), params={"limit": limit},
                            headers=self._headers)
            r.raise_for_status()
            return r.json()

    async def subscribe(self, on_event: Callable[[dict], None]) -> None:
        if not _HAS_WS:
            raise RuntimeError("Install websockets: pip install websockets")
        ws_url = self.base_url.replace("https://", "wss://").replace("http://", "ws://")
        uri = f"{ws_url}/ws/namespaces/{self.namespace}?token={self._token}"
        async with websockets.connect(uri) as ws:  # type: ignore[attr-defined]
            async for raw in ws:
                on_event(json.loads(raw))


async def create_namespace(base_url: str, name: str) -> dict:
    """Create a new namespace and return its metadata (includes owner_token)."""
    async with httpx.AsyncClient() as c:
        r = await c.post(f"{base_url.rstrip('/')}/api/namespaces", json={"name": name})
        r.raise_for_status()
        return r.json()
