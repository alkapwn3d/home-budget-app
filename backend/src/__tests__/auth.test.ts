import { describe, test, expect, beforeAll, afterEach } from 'bun:test';
import { cleanDatabase, createTestUser, API_URL } from './helpers';

describe('Auth API', () => {
  beforeAll(async () => {
    await cleanDatabase();
  });

  afterEach(async () => {
    await cleanDatabase();
  });

  test('should register a new user', async () => {
    const username = `user${Date.now()}`;
    const email = `${username}@example.com`;
    
    const response = await fetch(`${API_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password: 'password123' }),
    });

    expect(response.status).toBe(201);
    const data = await response.json() as { user: { username: string; email: string }; token: string };
    expect(data.user.username).toBe(username);
    expect(data.user.email).toBe(email);
    expect(data.token).toBeDefined();
  });

  test('should reject duplicate username', async () => {
    await createTestUser('duplicate', 'first@example.com');

    const response = await fetch(`${API_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        username: 'duplicate', 
        email: 'second@example.com',
        password: 'password123' 
      }),
    });

    expect(response.status).toBe(400);
    const data = await response.json() as { error: string };
    expect(data.error).toContain('Username already exists');
  });

  test('should reject duplicate email', async () => {
    await createTestUser('first', 'duplicate@example.com');

    const response = await fetch(`${API_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        username: 'second', 
        email: 'duplicate@example.com',
        password: 'password123' 
      }),
    });

    expect(response.status).toBe(400);
    const data = await response.json() as { error: string };
    expect(data.error).toContain('Email already exists');
  });

  test('should login with username', async () => {
    await createTestUser('logintest', 'login@example.com');

    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usernameOrEmail: 'logintest', password: 'password123' }),
    });

    expect(response.status).toBe(200);
    const data = await response.json() as { user: { username: string }; token: string };
    expect(data.user.username).toBe('logintest');
    expect(data.token).toBeDefined();
  });

  test('should login with email', async () => {
    await createTestUser('emailtest', 'email@example.com');

    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usernameOrEmail: 'email@example.com', password: 'password123' }),
    });

    expect(response.status).toBe(200);
    const data = await response.json() as { user: { email: string }; token: string };
    expect(data.user.email).toBe('email@example.com');
    expect(data.token).toBeDefined();
  });

  test('should reject invalid credentials', async () => {
    await createTestUser('wrongpass', 'wrong@example.com');

    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usernameOrEmail: 'wrongpass', password: 'wrongpassword' }),
    });

    expect(response.status).toBe(401);
  });

  test('should delete account', async () => {
    const { token } = await createTestUser('deletetest', 'delete@example.com');

    const response = await fetch(`${API_URL}/api/auth/account`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` },
    });

    expect(response.status).toBe(200);

    // Verify user is deleted
    const loginResponse = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usernameOrEmail: 'deletetest', password: 'password123' }),
    });

    expect(loginResponse.status).toBe(401);
  });

  test('should reject request without token', async () => {
    const response = await fetch(`${API_URL}/api/auth/account`, {
      method: 'DELETE',
    });

    expect(response.status).toBe(401);
  });
});
