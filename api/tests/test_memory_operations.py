"""Test shared memory read/write operations."""
import pytest
import json
from fastapi.testclient import TestClient


@pytest.fixture
def setup_namespace_and_agents(client: TestClient):
    """Setup namespace with two registered agents."""
    ns_resp = client.post(
        "/api/namespaces",
        json={"name": "memory-test", "description": "Test"}
    )
    ns_id = ns_resp.json()["namespace_id"]
    token = ns_resp.json()["token"]
    
    client.post(
        f"/api/namespaces/{ns_id}/agents",
        json={"agent_id": "agent-a", "agent_name": "AgentA"},
        headers={"Authorization": f"Bearer {token}"}
    )
    
    client.post(
        f"/api/namespaces/{ns_id}/agents",
        json={"agent_id": "agent-b", "agent_name": "AgentB"},
        headers={"Authorization": f"Bearer {token}"}
    )
    
    return ns_id, token


def test_agent_write_key(client: TestClient, setup_namespace_and_agents):
    """Test agent A writes a key to shared memory."""
    ns_id, token = setup_namespace_and_agents
    
    response = client.post(
        f"/api/namespaces/{ns_id}/memory",
        json={
            "agent_id": "agent-a",
            "key": "plan",
            "value": {"steps": ["step1", "step2"]},
            "ttl_seconds": 3600
        },
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 201
    data = response.json()
    assert data["key"] == "plan"
    assert data["version"] == 1
    assert "created_at" in data


def test_agent_cross_read_write(client: TestClient, setup_namespace_and_agents):
    """Test agent A writes, agent B reads the same value."""
    ns_id, token = setup_namespace_and_agents
    
    # Agent A writes
    write_resp = client.post(
        f"/api/namespaces/{ns_id}/memory",
        json={
            "agent_id": "agent-a",
            "key": "plan",
            "value": {"strategy": "optimize"},
            "ttl_seconds": 3600
        },
        headers={"Authorization": f"Bearer {token}"}
    )
    assert write_resp.status_code == 201
    
    # Agent B reads
    read_resp = client.get(
        f"/api/namespaces/{ns_id}/memory/plan",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert read_resp.status_code == 200
    data = read_resp.json()
    assert data["value"] == {"strategy": "optimize"}
    assert data["key"] == "plan"


def test_concurrent_writes_last_write_wins(client: TestClient, setup_namespace_and_agents):
    """Test concurrent writes increment version, last-write-wins."""
    ns_id, token = setup_namespace_and_agents
    
    # Agent A writes v1
    resp1 = client.post(
        f"/api/namespaces/{ns_id}/memory",
        json={
            "agent_id": "agent-a",
            "key": "counter",
            "value": {"count": 1},
            "ttl_seconds": 3600
        },
        headers={"Authorization": f"Bearer {token}"}
    )
    assert resp1.json()["version"] == 1
    
    # Agent B writes v2 (same key, different value)
    resp2 = client.post(
        f"/api/namespaces/{ns_id}/memory",
        json={
            "agent_id": "agent-b",
            "key": "counter",
            "value": {"count": 2},
            "ttl_seconds": 3600
        },
        headers={"Authorization": f"Bearer {token}"}
    )
    assert resp2.json()["version"] == 2
    
    # Read should return the latest value
    read_resp = client.get(
        f"/api/namespaces/{ns_id}/memory/counter",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert read_resp.json()["value"]["count"] == 2
    assert read_resp.json()["version"] == 2


def test_memory_delete_removes_entry(client: TestClient, setup_namespace_and_agents):
    """Test DELETE removes entry from shared memory."""
    ns_id, token = setup_namespace_and_agents
    
    # Write a key
    client.post(
        f"/api/namespaces/{ns_id}/memory",
        json={
            "agent_id": "agent-a",
            "key": "temp-key",
            "value": {"data": "temporary"},
            "ttl_seconds": 3600
        },
        headers={"Authorization": f"Bearer {token}"}
    )
    
    # Delete it
    delete_resp = client.delete(
        f"/api/namespaces/{ns_id}/memory/temp-key",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert delete_resp.status_code == 204
    
    # Verify it's gone
    get_resp = client.get(
        f"/api/namespaces/{ns_id}/memory/temp-key",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert get_resp.status_code == 404


def test_memory_overwrite_value(client: TestClient, setup_namespace_and_agents):
    """Test overwriting an existing memory entry."""
    ns_id, token = setup_namespace_and_agents
    
    # Write initial value
    client.post(
        f"/api/namespaces/{ns_id}/memory",
        json={
            "agent_id": "agent-a",
            "key": "config",
            "value": {"mode": "dev"},
            "ttl_seconds": 3600
        },
        headers={"Authorization": f"Bearer {token}"}
    )
    
    # Overwrite with new value
    resp = client.post(
        f"/api/namespaces/{ns_id}/memory",
        json={
            "agent_id": "agent-b",
            "key": "config",
            "value": {"mode": "prod"},
            "ttl_seconds": 3600
        },
        headers={"Authorization": f"Bearer {token}"}
    )
    assert resp.status_code == 201
    assert resp.json()["version"] == 2
    assert resp.json()["value"]["mode"] == "prod"
