"""Test authentication and authorization."""
import pytest
from fastapi.testclient import TestClient


@pytest.fixture
def namespace_with_token(client: TestClient):
    """Create a namespace with token."""
    response = client.post(
        "/api/namespaces",
        json={"name": "auth-test", "description": "Test"}
    )
    ns_id = response.json()["namespace_id"]
    token = response.json()["token"]
    return ns_id, token


def test_missing_bearer_token_rejected(client: TestClient, namespace_with_token):
    """Test that requests without bearer token are rejected."""
    ns_id, _ = namespace_with_token
    
    response = client.get(f"/api/namespaces/{ns_id}")
    assert response.status_code == 401
    assert "authorization" in response.json()["detail"].lower()


def test_invalid_bearer_token_rejected(client: TestClient, namespace_with_token):
    """Test that invalid bearer tokens are rejected."""
    ns_id, _ = namespace_with_token
    
    response = client.get(
        f"/api/namespaces/{ns_id}",
        headers={"Authorization": "Bearer invalid-token-xyz"}
    )
    assert response.status_code == 401


def test_bearer_token_wrong_format_rejected(client: TestClient, namespace_with_token):
    """Test that malformed auth headers are rejected."""
    ns_id, _ = namespace_with_token
    
    # Missing Bearer prefix
    response = client.get(
        f"/api/namespaces/{ns_id}",
        headers={"Authorization": "invalid-token"}
    )
    assert response.status_code == 401


def test_valid_token_accepted(client: TestClient, namespace_with_token):
    """Test that valid tokens are accepted."""
    ns_id, token = namespace_with_token
    
    response = client.get(
        f"/api/namespaces/{ns_id}",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200


def test_wrong_namespace_token(client: TestClient, client: TestClient):
    """Test that token from one namespace doesn't work for another."""
    # Create first namespace
    ns1_resp = client.post(
        "/api/namespaces",
        json={"name": "ns1", "description": "Test1"}
    )
    ns1_id = ns1_resp.json()["namespace_id"]
    ns1_token = ns1_resp.json()["token"]
    
    # Create second namespace
    ns2_resp = client.post(
        "/api/namespaces",
        json={"name": "ns2", "description": "Test2"}
    )
    ns2_id = ns2_resp.json()["namespace_id"]
    
    # Try to access ns2 with ns1's token
    response = client.get(
        f"/api/namespaces/{ns2_id}",
        headers={"Authorization": f"Bearer {ns1_token}"}
    )
    assert response.status_code == 401


def test_empty_bearer_token_rejected(client: TestClient, namespace_with_token):
    """Test that empty bearer tokens are rejected."""
    ns_id, _ = namespace_with_token
    
    response = client.get(
        f"/api/namespaces/{ns_id}",
        headers={"Authorization": "Bearer "}
    )
    assert response.status_code == 401
