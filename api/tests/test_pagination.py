"""Test pagination of memory entries and agents."""
import pytest
from fastapi.testclient import TestClient


@pytest.fixture
def namespace_with_data(client: TestClient):
    """Create namespace with multiple entries."""
    ns_resp = client.post(
        "/api/namespaces",
        json={"name": "pagination-test", "description": "Test"}
    )
    ns_id = ns_resp.json()["namespace_id"]
    token = ns_resp.json()["token"]
    
    # Register agents
    for i in range(3):
        client.post(
            f"/api/namespaces/{ns_id}/agents",
            json={"agent_id": f"agent-{i}", "agent_name": f"Agent{i}"},
            headers={"Authorization": f"Bearer {token}"}
        )
    
    # Write memory entries
    for i in range(15):
        client.post(
            f"/api/namespaces/{ns_id}/memory",
            json={
                "agent_id": f"agent-{i % 3}",
                "key": f"key-{i:02d}",
                "value": {"index": i},
                "ttl_seconds": 3600
            },
            headers={"Authorization": f"Bearer {token}"}
        )
    
    return ns_id, token


def test_list_memory_default_page_size(client: TestClient, namespace_with_data):
    """Test listing memory with default page size."""
    ns_id, token = namespace_with_data
    
    response = client.get(
        f"/api/namespaces/{ns_id}/memory",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200
    data = response.json()
    assert "items" in data
    assert "total" in data
    assert "page" in data
    assert "page_size" in data
    assert len(data["items"]) > 0
    assert data["total"] >= 15


def test_list_memory_pagination_page_2(client: TestClient, namespace_with_data):
    """Test pagination - retrieve second page."""
    ns_id, token = namespace_with_data
    
    # First page
    page1 = client.get(
        f"/api/namespaces/{ns_id}/memory?page=1&page_size=5",
        headers={"Authorization": f"Bearer {token}"}
    ).json()
    
    # Second page
    page2 = client.get(
        f"/api/namespaces/{ns_id}/memory?page=2&page_size=5",
        headers={"Authorization": f"Bearer {token}"}
    ).json()
    
    assert len(page1["items"]) == 5
    assert len(page2["items"]) == 5
    
    # Ensure different items
    keys1 = [item["key"] for item in page1["items"]]
    keys2 = [item["key"] for item in page2["items"]]
    assert len(set(keys1) & set(keys2)) == 0


def test_list_memory_custom_page_size(client: TestClient, namespace_with_data):
    """Test listing with custom page size."""
    ns_id, token = namespace_with_data
    
    response = client.get(
        f"/api/namespaces/{ns_id}/memory?page_size=3",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200
    data = response.json()
    assert len(data["items"]) == 3
    assert data["page_size"] == 3


def test_list_agents_paginated(client: TestClient, namespace_with_data):
    """Test agent listing with pagination."""
    ns_id, token = namespace_with_data
    
    response = client.get(
        f"/api/namespaces/{ns_id}/agents?page=1&page_size=2",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200
    data = response.json()
    assert len(data["items"]) == 2
    assert data["total"] == 3


def test_list_memory_out_of_range_page(client: TestClient, namespace_with_data):
    """Test requesting page beyond available data."""
    ns_id, token = namespace_with_data
    
    response = client.get(
        f"/api/namespaces/{ns_id}/memory?page=999&page_size=10",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200
    data = response.json()
    assert len(data["items"]) == 0
