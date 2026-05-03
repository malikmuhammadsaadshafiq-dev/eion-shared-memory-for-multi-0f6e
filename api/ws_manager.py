import json
from collections import defaultdict
from fastapi import WebSocket


class WSManager:
    """Tracks active WebSocket connections per namespace and broadcasts events."""

    def __init__(self) -> None:
        self._conns: dict[str, list[WebSocket]] = defaultdict(list)

    async def connect(self, ns: str, ws: WebSocket) -> None:
        await ws.accept()
        self._conns[ns].append(ws)

    def disconnect(self, ns: str, ws: WebSocket) -> None:
        self._conns[ns] = [w for w in self._conns[ns] if w is not ws]

    async def broadcast(self, ns: str, event_type: str, payload: dict) -> None:
        if not self._conns.get(ns):
            return
        msg = json.dumps({"type": event_type, "payload": payload})
        dead: list[WebSocket] = []
        for ws in list(self._conns[ns]):
            try:
                await ws.send_text(msg)
            except Exception:
                dead.append(ws)
        for ws in dead:
            self.disconnect(ns, ws)


# Singleton shared across the process lifetime
manager = WSManager()
