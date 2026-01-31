import { describe, test, expect, beforeAll, afterEach } from 'bun:test';
import { cleanDatabase, createTestUser, API_URL } from './helpers';

describe('Categories API', () => {
  let token: string;

  beforeAll(async () => {
    await cleanDatabase();
    const { token: authToken } = await createTestUser();
    token = authToken;
  });

  afterEach(async () => {
    // Clean categories but keep user
    const { PrismaClient } = await import('@prisma/client');
    const prisma = new PrismaClient();
    await prisma.category.deleteMany();
  });

  test('should create a category', async () => {
    const res = await fetch(`${API_URL}/api/categories`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Groceries',
        color: '#00d9a3',
      }),
    });

    expect(res.status).toBe(201);
    const data = await res.json() as { category: { name: string; color: string } };
    expect(data.category.name).toBe('Groceries');
    expect(data.category.color).toBe('#00d9a3');
  });

  test('should get all categories', async () => {
    // Create a category first
    await fetch(`${API_URL}/api/categories`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: 'Food', color: '#ff0000' }),
    });

    const res = await fetch(`${API_URL}/api/categories`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });

    expect(res.status).toBe(200);
    const data = await res.json() as { categories: unknown[] };
    expect(data.categories.length).toBeGreaterThan(0);
  });

  test('should create subcategory', async () => {
    // Create parent
    const parentRes = await fetch(`${API_URL}/api/categories`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: 'Utilities', color: '#0000ff' }),
    });
    const parentData = await parentRes.json() as { category: { id: string } };

    // Create subcategory
    const res = await fetch(`${API_URL}/api/categories`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Electric',
        color: '#00ff00',
        parentId: parentData.category.id,
      }),
    });

    expect(res.status).toBe(201);
    const data = await res.json() as { category: { name: string; parentId: string } };
    expect(data.category.name).toBe('Electric');
    expect(data.category.parentId).toBe(parentData.category.id);
  });

  test('should reject invalid color', async () => {
    const res = await fetch(`${API_URL}/api/categories`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Test',
        color: 'invalid',
      }),
    });

    expect(res.status).toBe(400);
  });

  test('should update category', async () => {
    // Create category
    const createRes = await fetch(`${API_URL}/api/categories`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: 'Old Name', color: '#000000' }),
    });
    const createData = await createRes.json() as { category: { id: string } };

    // Update it
    const res = await fetch(`${API_URL}/api/categories/${createData.category.id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: 'New Name' }),
    });

    expect(res.status).toBe(200);
    const data = await res.json() as { category: { name: string } };
    expect(data.category.name).toBe('New Name');
  });

  test('should delete category', async () => {
    // Create category
    const createRes = await fetch(`${API_URL}/api/categories`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: 'To Delete', color: '#ffffff' }),
    });
    const createData = await createRes.json() as { category: { id: string } };

    // Delete it
    const res = await fetch(`${API_URL}/api/categories/${createData.category.id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` },
    });

    expect(res.status).toBe(200);

    // Verify it's gone
    const getRes = await fetch(`${API_URL}/api/categories`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });
    const getData = await getRes.json() as { categories: unknown[] };
    expect(getData.categories.length).toBe(0);
  });

  test('should reject unauthorized access', async () => {
    const res = await fetch(`${API_URL}/api/categories`);
    expect(res.status).toBe(401);
  });
});
