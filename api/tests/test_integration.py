"""Integration tests - full workflows."""
import pytest
from fastapi.testclient import TestClient


@pytest.fixture
def full_setup(client: TestClient):
    """Complete setup: namespace, agents, and memory."""
    # Create namespace
    ns_resp = client.post(
        "/api/namespaces",
        json={"name": "integration-test", "description": "Full workflow test"}
    )
    ns_id = ns_resp.json()["namespace_id"]
    token = ns_resp.json()["token"]
    
    # Register agents
    agent_a = client.post(
        f"/api/namespaces/{ns_id}/agents",
        json={"agent_id": "coordinator", "agent_name": "Coordinator"},
        headers={"Authorization": f"Bearer {token}"}
    ).json()
    
    agent_b = client.post(
        f"/api/namespaces/{ns_id}/agents",
        json={"agent_id": "executor", "agent_name": "Executor"},
        headers={"Authorization": f"Bearer {token}"}
    ).json()
    
    return ns_id, token, agent_a, agent_b


def test_multi_agent_workflow(client: TestClient, full_setup):
    """Test realistic multi-agent workflow."""
    ns_id, token, agent_a, agent_b = full_setup
    
    # Coordinator writes a task plan
    plan_resp = client.post(
        f"/api/namespaces/{ns_id}/memory",
        json={
            "agent_id": agent_a["agent_id"],
            "key": "task-plan",
            "value": {
                "task_id": "task-123",
                "steps": ["validate", "process", "store"],
                "status": "pending"
            },
            "ttl_seconds": 3600
        },
        headers={"Authorization": f"Bearer {token}"}
    )
    assert plan_resp.status_code == 201
    plan_version = plan_resp.json()["version"]
    
    # Executor reads the plan
    read_resp = client.get(
        f"/api/namespaces/{ns_id}/memory/task-plan",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert read_resp.status_code == 200
    plan = read_resp.json()["value"]
    assert plan["task_id"] == "task-123"
    
    # Executor updates status via new memory write
    status_resp = client.post(
        f"/api/namespaces/{ns_id}/memory",
        json={
            "agent_id": agent_b["agent_id"],
            "key": "task-status",
            "value": {
                "task_id": "task-123",
                "status": "in_progress",
                "progress": 0.5
            },
            "ttl_seconds": 3600
        },
        headers={"Authorization": f"Bearer {token}"}
    )
    assert status_resp.status_code == 201
    
    # Coordinator reads status
    status_read = client.get(
        f"/api/namespaces/{ns_id}/memory/task-status",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert status_read.status_code == 200
    status = status_read.json()["value"]
    assert status["status"] == "in_progress"


def test_memory_lifecycle(client: TestClient, full_setup):
    """Test complete memory entry lifecycle."""
    ns_id, token, agent_a, agent_b = full_setup
    
    # Create
    create_resp = client.post(
        f"/api/namespaces/{ns_id}/memory",
        json={
            "agent_id": agent_a["agent_id"],
            "key": "lifecycle-test",
            "value": {"stage": "created"},
            "ttl_seconds": 3600
        },
        headers={"Authorization": f"Bearer {token}"}
    )
    assert create_resp.status_code == 201
    version1 = create_resp.json()["version"]
    
    # Read
    read1 = client.get(
        f"/api/namespaces/{ns_id}/memory/lifecycle-test",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert read1.json()["value"]["stage"] == "created"
    
    # Update
    update_resp = client.post(
        f"/api/namespaces/{ns_id}/memory",
        json={
            "agent_id": agent_b["agent_id"],
            "key": "lifecycle-test",
            "value": {"stage": "updated"},
            "ttl_seconds": 3600
        },
        headers={"Authorization": f"Bearer {token}"}
    )
    assert update_resp.status_code == 201
    version2 = update_resp.json()["version"]
    assert version2 > version1
    
    # Read updated
    read2 = client.get(
        f"/api/namespaces/{ns_id}/memory/lifecycle-test",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert read2.json()["value"]["stage"] == "updated"
    
    # Delete
    delete_resp = client.delete(
        f"/api/namespaces/{ns_id}/memory/lifecycle-test",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert delete_resp.status_code == 204
    
    # Verify deleted
    read3 = client.get(
        f"/api/namespaces/{ns_id}/memory/lifecycle-test",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert read3.status_code == 404


def test_namespace_isolation(client: TestClient):
    """Test that namespaces are properly isolated."""
    # Create two namespaces
    ns1_resp = client.post(
        "/api/namespaces",
        json={"name": "ns-isolated-1", "description": "Test1"}
    )
    ns1_id = ns1_resp.json()["namespace_id"]
    ns1_token = ns1_resp.json()["token"]
    
    ns2_resp = client.post(
        "/api/namespaces",
        json={"name": "ns-isolated-2", "description": "Test2"}
    )
    ns2_id = ns2_resp.json()["namespace_id"]
    ns2_token = ns2_resp.json()["token"]
    
    # Register agents in each
    client.post(
        f"/api/namespaces/{ns1_id}/agents",
        json={"agent_id": "agent-1", "agent_name": "Agent1"},
        headers={"Authorization": f"Bearer {ns1_token}"}
    )
    
    client.post(
        f"/api/namespaces/{ns2_id}/agents",
        json={"agent_id": "agent-2", "agent_name": "Agent2"},
        headers={"Authorization": f"Bearer {ns2_token}"}
    )
    
    # Write to ns1
    client.post(
        f"/api/namespaces/{ns1_id}/memory",
        json={
            "agent_id": "agent-1",
            "key": "ns1-data",
            "value": {"namespace": "one"},
            "ttl_seconds": 3600
        },
        headers={"Authorization": f"Bearer {ns1_token}"}
    )
    
    # Write to ns2
    client.post(
        f"/api/namespaces/{ns2_id}/memory",
        json={
            "agent_id": "agent-2",
            "key": "ns2-data",
            "value": {"namespace": "two"},
            "ttl_seconds": 3600
        },
        headers={"Authorization": f"Bearer {ns2_token}"}
    )
    
    # Try to read ns1 data from ns2 (should fail)
    read_resp = client.get(
        f"/api/namespaces/{ns2_id}/memory/ns1-data",
        headers={"Authorization": f"Bearer {ns2_token}"}
    )
    assert read_resp.status_code == 404
    
    # Verify can still read own data
    ns1_data = client.get(
        f"/api/namespaces/{ns1_id}/memory/ns1-data",
        headers={"Authorization": f"Bearer {ns1_token}"}
    )
    assert ns1_data.status_code == 200
    assert ns1_data.json()["value"]["namespace"] == "one"


def test_bulk_operations(client: TestClient, full_setup):
    """Test handling multiple sequential operations."""
    ns_id, token, agent_a, agent_b = full_setup
    
    # Write 10 entries
    for i in range(10):
        resp = client.post(
            f"/api/namespaces/{ns_id}/memory",
            json={
                "agent_id": agent_a["agent_id"],
                "key": f"bulk-{i}",
                "value": {"index": i, "data": f"item-{i}"},
                "ttl_seconds": 3600
            },
            headers={"Authorization": f"Bearer {token}"}
        )
        assert resp.status_code == 201
    
    # List all entries
    list_resp = client.get(
        f"/api/namespaces/{ns_id}/memory",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert list_resp.status_code == 200
    items = list_resp.json()["items"]
    assert len(items) >= 10
    
    # Verify all written
    keys = [item["key"] for item in items]
    for i in range(10):
        assert f"bulk-{i}" in keys
