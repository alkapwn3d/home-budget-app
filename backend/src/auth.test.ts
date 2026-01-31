import { describe, test, expect } from 'bun:test';

describe('Auth API', () => {
  const API_URL = 'http://localhost:3000';

  test('should register a new user', async () => {
    const username = `user${Date.now()}`;
    const response = await fetch(`${API_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password: 'password123' }),
    });

    expect(response.status).toBe(201);
    const data = await response.json() as { user: { username: string }; token: string };
    expect(data.user.username).toBe(username);
    expect(data.token).toBeDefined();
  });

  test('should login existing user', async () => {
    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'testuser', password: 'testpass123' }),
    });

    expect(response.status).toBe(200);
    const data = await response.json() as { user: { username: string }; token: string };
    expect(data.user.username).toBe('testuser');
    expect(data.token).toBeDefined();
  });

  test('should reject invalid credentials', async () => {
    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'testuser', password: 'wrongpassword' }),
    });

    expect(response.status).toBe(401);
  });
});
