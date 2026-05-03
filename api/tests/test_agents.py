"""Test agent registration and management."""
import pytest
from fastapi.testclient import TestClient


@pytest.fixture
def namespace_with_token(client: TestClient):
    """Create a namespace and return ID + token."""
    response = client.post(
        "/api/namespaces",
        json={"name": "test-ns", "description": "Test"}
    )
    ns_id = response.json()["namespace_id"]
    token = response.json()["token"]
    return ns_id, token


def test_register_agent(client: TestClient, namespace_with_token):
    """Test registering an agent in a namespace."""
    ns_id, token = namespace_with_token
    
    response = client.post(
        f"/api/namespaces/{ns_id}/agents",
        json={"agent_id": "agent-1", "agent_name": "TestAgent"},
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 201
    data = response.json()
    assert data["agent_id"] == "agent-1"
    assert data["agent_name"] == "TestAgent"
    assert "registered_at" in data


def test_register_two_agents(client: TestClient, namespace_with_token):
    """Test registering two agents in the same namespace."""
    ns_id, token = namespace_with_token
    
    agent1 = client.post(
        f"/api/namespaces/{ns_id}/agents",
        json={"agent_id": "agent-a", "agent_name": "AgentA"},
        headers={"Authorization": f"Bearer {token}"}
    )
    assert agent1.status_code == 201
    
    agent2 = client.post(
        f"/api/namespaces/{ns_id}/agents",
        json={"agent_id": "agent-b", "agent_name": "AgentB"},
        headers={"Authorization": f"Bearer {token}"}
    )
    assert agent2.status_code == 201
    
    # Verify both agents are registered
    get_response = client.get(
        f"/api/namespaces/{ns_id}",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert get_response.status_code == 200
    assert get_response.json()["agent_count"] == 2


def test_register_duplicate_agent(client: TestClient, namespace_with_token):
    """Test that duplicate agent IDs are rejected."""
    ns_id, token = namespace_with_token
    
    client.post(
        f"/api/namespaces/{ns_id}/agents",
        json={"agent_id": "same-id", "agent_name": "Agent1"},
        headers={"Authorization": f"Bearer {token}"}
    )
    
    response = client.post(
        f"/api/namespaces/{ns_id}/agents",
        json={"agent_id": "same-id", "agent_name": "Agent2"},
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 409


def test_list_agents(client: TestClient, namespace_with_token):
    """Test listing agents in a namespace."""
    ns_id, token = namespace_with_token
    
    for i in range(3):
        client.post(
            f"/api/namespaces/{ns_id}/agents",
            json={"agent_id": f"agent-{i}", "agent_name": f"Agent{i}"},
            headers={"Authorization": f"Bearer {token}"}
        )
    
    response = client.get(
        f"/api/namespaces/{ns_id}/agents",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200
    agents = response.json()["items"]
    assert len(agents) == 3
