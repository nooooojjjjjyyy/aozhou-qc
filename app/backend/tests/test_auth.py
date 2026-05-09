import pytest
from httpx import AsyncClient

@pytest.mark.asyncio
async def test_register(client: AsyncClient):
    resp = await client.post("/api/auth/register", json={
        "username": "testuser",
        "password": "testpass123",
        "display_name": "Test User",
        "role": "admin",
        "locale": "zh-CN",
    })
    assert resp.status_code == 201
    data = resp.json()
    assert data["username"] == "testuser"
    assert data["display_name"] == "Test User"
    assert "password" not in data

@pytest.mark.asyncio
async def test_login(client: AsyncClient):
    await client.post("/api/auth/register", json={
        "username": "loginuser",
        "password": "loginpass123",
        "display_name": "Login User",
    })
    resp = await client.post("/api/auth/login", json={
        "username": "loginuser",
        "password": "loginpass123",
    })
    assert resp.status_code == 200
    data = resp.json()
    assert "token" in data
    assert data["user"]["username"] == "loginuser"

@pytest.mark.asyncio
async def test_me(client: AsyncClient):
    await client.post("/api/auth/register", json={
        "username": "meuser",
        "password": "mepass123",
        "display_name": "Me User",
    })
    login_resp = await client.post("/api/auth/login", json={
        "username": "meuser",
        "password": "mepass123",
    })
    token = login_resp.json()["token"]
    resp = await client.get("/api/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert resp.status_code == 200
    assert resp.json()["username"] == "meuser"

@pytest.mark.asyncio
async def test_health(client: AsyncClient):
    resp = await client.get("/api/health")
    assert resp.status_code == 200
    assert resp.json()["status"] == "ok"
