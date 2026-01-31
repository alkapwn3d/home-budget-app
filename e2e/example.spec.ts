import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('should register and login', async ({ page }) => {
    await page.goto('/login');

    // Register
    const username = `user${Date.now()}`;
    await page.fill('input[type="text"]', username);
    await page.fill('input[type="password"]', 'password123');
    await page.click('button[type="submit"]');

    // Should redirect to dashboard
    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('text=Welcome')).toBeVisible();

    // Logout
    await page.click('text=Logout');
    await expect(page).toHaveURL('/login');

    // Login again
    await page.fill('input[type="text"]', username);
    await page.fill('input[type="password"]', 'password123');
    await page.click('button[type="submit"]');

    await expect(page).toHaveURL('/dashboard');
  });

  test('should show error for invalid credentials', async ({ page }) => {
    await page.goto('/login');

    await page.fill('input[type="text"]', 'nonexistent');
    await page.fill('input[type="password"]', 'wrongpass');
    await page.click('button[type="submit"]');

    await expect(page.locator('text=Invalid credentials')).toBeVisible();
  });
});

