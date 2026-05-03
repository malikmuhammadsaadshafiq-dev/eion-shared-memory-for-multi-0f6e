"""Test WebSocket event streaming."""
import pytest
import asyncio
import json
from fastapi.testclient import TestClient


@pytest.fixture
def namespace_with_token(client: TestClient):
    """Create a namespace with agents."""
    ns_resp = client.post(
        "/api/namespaces",
        json={"name": "ws-test", "description": "Test"}
    )
    ns_id = ns_resp.json()["namespace_id"]
    token = ns_resp.json()["token"]
    
    client.post(
        f"/api/namespaces/{ns_id}/agents",
        json={"agent_id": "agent-a", "agent_name": "AgentA"},
        headers={"Authorization": f"Bearer {token}"}
    )
    
    return ns_id, token


def test_websocket_connection_requires_auth(client: TestClient, namespace_with_token):
    """Test that WS connection fails without valid token."""
    ns_id, token = namespace_with_token
    
    with pytest.raises(Exception):
        with client.websocket_connect(
            f"/ws/{ns_id}"
        ):
            pass


def test_websocket_write_event_emitted(client: TestClient, namespace_with_token):
    """Test that write events are emitted to WS subscribers."""
    ns_id, token = namespace_with_token
    
    with client.websocket_connect(
        f"/ws/{ns_id}",
        headers={"Authorization": f"Bearer {token}"}
    ) as websocket:
        # Send write from HTTP client
        client.post(
            f"/api/namespaces/{ns_id}/memory",
            json={
                "agent_id": "agent-a",
                "key": "test-key",
                "value": {"msg": "hello"},
                "ttl_seconds": 3600
            },
            headers={"Authorization": f"Bearer {token}"}
        )
        
        # Receive event on WS (with timeout)
        try:
            data = websocket.receive_json(timeout=2.0)
            assert data["type"] == "memory_write"
            assert data["key"] == "test-key"
        except asyncio.TimeoutError:
            pytest.fail("WS event not received within timeout")


def test_websocket_delete_event_emitted(client: TestClient, namespace_with_token):
    """Test that delete events are emitted to WS subscribers."""
    ns_id, token = namespace_with_token
    
    # Write first
    client.post(
        f"/api/namespaces/{ns_id}/memory",
        json={
            "agent_id": "agent-a",
            "key": "to-delete",
            "value": {"temp": True},
            "ttl_seconds": 3600
        },
        headers={"Authorization": f"Bearer {token}"}
    )
    
    with client.websocket_connect(
        f"/ws/{ns_id}",
        headers={"Authorization": f"Bearer {token}"}
    ) as websocket:
        # Delete via HTTP
        client.delete(
            f"/api/namespaces/{ns_id}/memory/to-delete",
            headers={"Authorization": f"Bearer {token}"}
        )
        
        # Receive event on WS
        try:
            data = websocket.receive_json(timeout=2.0)
            assert data["type"] == "memory_delete"
            assert data["key"] == "to-delete"
        except asyncio.TimeoutError:
            pytest.fail("WS event not received within timeout")


def test_websocket_multiple_subscribers(client: TestClient, namespace_with_token):
    """Test that multiple WS clients receive the same event."""
    ns_id, token = namespace_with_token
    
    with client.websocket_connect(
        f"/ws/{ns_id}",
        headers={"Authorization": f"Bearer {token}"}
    ) as ws1:
        with client.websocket_connect(
            f"/ws/{ns_id}",
            headers={"Authorization": f"Bearer {token}"}
        ) as ws2:
            # Write from HTTP
            client.post(
                f"/api/namespaces/{ns_id}/memory",
                json={
                    "agent_id": "agent-a",
                    "key": "broadcast",
                    "value": {"all": "see-this"},
                    "ttl_seconds": 3600
                },
                headers={"Authorization": f"Bearer {token}"}
            )
            
            # Both should receive
            try:
                data1 = ws1.receive_json(timeout=2.0)
                data2 = ws2.receive_json(timeout=2.0)
                assert data1["key"] == "broadcast"
                assert data2["key"] == "broadcast"
            except asyncio.TimeoutError:
                pytest.fail("WS event not received by all clients")
