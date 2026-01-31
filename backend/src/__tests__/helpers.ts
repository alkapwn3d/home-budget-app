import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL || 'postgresql://postgres:@localhost:5432/budget_app_test',
    },
  },
});

export const API_URL = process.env.API_URL || 'http://localhost:3000';

export async function cleanDatabase() {
  await prisma.expense.deleteMany();
  await prisma.income.deleteMany();
  await prisma.budget.deleteMany();
  await prisma.savingsTarget.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();
}

export async function createTestUser(username = 'testuser', email = 'test@example.com') {
  const response = await fetch(`${API_URL}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username,
      email,
      password: 'password123',
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to create test user: ${await response.text()}`);
  }

  const data = await response.json() as { user: { id: string; username: string; email: string }; token: string };
  return data;
}

export async function loginTestUser(usernameOrEmail = 'testuser') {
  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      usernameOrEmail,
      password: 'password123',
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to login test user: ${await response.text()}`);
  }

  const data = await response.json() as { token: string };
  return data.token;
}
