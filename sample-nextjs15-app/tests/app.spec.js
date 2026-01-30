import { test, expect } from '@playwright/test';

test.describe('Next.js 15 Sample App E2E Tests', () => {
  test('homepage loads correctly', async ({ page }) => {
    await page.goto('http://localhost:3000');
    
    await expect(page.locator('h1')).toContainText('Next.js 15 Sample App');
    await expect(page.locator('text=Version: Next.js 15.5.11')).toBeVisible();
  });

  test('blog post page works with dynamic params', async ({ page }) => {
    await page.goto('http://localhost:3000/blog/example-post');
    
    await expect(page.locator('h1')).toContainText('Blog Post: example-post');
    await expect(page.locator('text=Breaking Change')).toBeVisible();
  });

  test('product page displays correct product ID', async ({ page }) => {
    await page.goto('http://localhost:3000/product/123');
    
    await expect(page.locator('h1')).toContainText('Product #123');
    await expect(page.locator('text=Breaking Change Alert')).toBeVisible();
  });

  test('search page handles query parameters', async ({ page }) => {
    await page.goto('http://localhost:3000/search?q=demo');
    
    await expect(page.locator('h1')).toContainText('Search Results');
    await expect(page.locator('text=Showing results for:')).toBeVisible();
    await expect(page.locator('strong')).toContainText('demo');
  });

  test('shop page renders products', async ({ page }) => {
    await page.goto('http://localhost:3000/shop');
    
    await expect(page.locator('h1')).toContainText('Shop');
    await expect(page.locator('text=Product 1')).toBeVisible();
    await expect(page.locator('text=Image Component Changes')).toBeVisible();
  });

  test('navigation links work', async ({ page }) => {
    await page.goto('http://localhost:3000');
    
    // Click on blog link
    await page.click('text=Blog Post →');
    await expect(page).toHaveURL(/.*blog\/example-post/);
    
    // Go back and try another link
    await page.goto('http://localhost:3000');
    await page.click('text=Search →');
    await expect(page).toHaveURL(/.*search/);
  });

  test('API routes respond correctly', async ({ request }) => {
    // Test user API
    const response = await request.get('http://localhost:3000/api/user');
    
    // Should return 401 without token
    expect(response.status()).toBe(401);
  });

  test('all pages load without errors', async ({ page }) => {
    const pages = [
      '/',
      '/blog/example-post',
      '/product/123',
      '/search?q=test',
      '/shop'
    ];

    for (const path of pages) {
      await page.goto(`http://localhost:3000${path}`);
      // Check that page doesn't have critical errors
      const errors = [];
      page.on('pageerror', error => errors.push(error));
      await page.waitForLoadState('networkidle');
      expect(errors).toHaveLength(0);
    }
  });
});
