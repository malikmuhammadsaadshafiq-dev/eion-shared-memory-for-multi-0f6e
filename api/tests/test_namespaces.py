"""Test namespace creation and token generation."""
import pytest
from fastapi.testclient import TestClient


def test_create_namespace_returns_token(client: TestClient):
    """Test that creating a namespace returns a valid token."""
    response = client.post(
        "/api/namespaces",
        json={"name": "test-namespace", "description": "Test namespace"}
    )
    assert response.status_code == 201
    data = response.json()
    assert "namespace_id" in data
    assert "token" in data
    assert len(data["token"]) > 0
    assert data["name"] == "test-namespace"


def test_create_namespace_duplicate_name(client: TestClient):
    """Test that duplicate namespace names are handled."""
    client.post(
        "/api/namespaces",
        json={"name": "unique-ns", "description": "First"}
    )
    response = client.post(
        "/api/namespaces",
        json={"name": "unique-ns", "description": "Second"}
    )
    assert response.status_code == 409


def test_get_namespace_with_token(client: TestClient):
    """Test fetching namespace details with token."""
    create_resp = client.post(
        "/api/namespaces",
        json={"name": "my-namespace", "description": "Test"}
    )
    namespace_id = create_resp.json()["namespace_id"]
    token = create_resp.json()["token"]
    
    response = client.get(
        f"/api/namespaces/{namespace_id}",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "my-namespace"
    assert data["agent_count"] == 0


def test_list_namespaces(client: TestClient):
    """Test listing all namespaces."""
    for i in range(3):
        client.post(
            "/api/namespaces",
            json={"name": f"ns-{i}", "description": f"Namespace {i}"}
        )
    
    response = client.get("/api/namespaces")
    assert response.status_code == 200
    data = response.json()
    assert len(data["items"]) >= 3
