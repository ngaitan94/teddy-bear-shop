import { test, expect, devices } from '@playwright/test';

test.describe('Landing Page', () => {
  test('should load landing page with hero section', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('habla por ti');
    await expect(page.locator('text=Empezar ahora')).toBeVisible();
    await expect(page.locator('text=Cómo funciona')).toBeVisible();
  });

  test('should navigate to personalizar page', async ({ page }) => {
    await page.goto('/');
    await page.click('text=Empezar ahora');
    await expect(page).toHaveURL(/.*personalizar/);
  });

  test('should show how it works section', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('text=Tres pasos para emocionar')).toBeVisible();
    await expect(page.locator('text=Elige tu peluche')).toBeVisible();
    await expect(page.locator('text=Graba tu voz')).toBeVisible();
    await expect(page.locator('text=Llega y emociona')).toBeVisible();
  });
});

test.describe('Product Catalog', () => {
  test('should show all 6 peluches on peluches page', async ({ page }) => {
    await page.goto('/peluches');
    await expect(page.locator('h1')).toContainText('Nuestros Peluches');
    
    const productCards = page.locator('a[href^="/producto/"]');
    await expect(productCards).toHaveCount(6);
  });

  test('should navigate to product detail page', async ({ page }) => {
    await page.goto('/peluches');
    await page.click('a[href="/producto/osito-cafe"]');
    await expect(page).toHaveURL(/.*producto\/osito-cafe/);
    await expect(page.locator('h1')).toContainText('Osito Café');
  });
});

test.describe('Product Detail Page', () => {
  test('should show product details and variants', async ({ page }) => {
    await page.goto('/producto/osito-cafe');
    await expect(page.locator('h1')).toContainText('Osito Café');
    await expect(page.locator('text=Tamaño')).toBeVisible();
    await expect(page.locator('text=Packaging')).toBeVisible();
  });

  test('should show packaging options', async ({ page }) => {
    await page.goto('/producto/osito-cafe');
    await expect(page.locator('text=Caja Básica')).toBeVisible();
    await expect(page.locator('text=Estuche Premium')).toBeVisible();
    await expect(page.locator('text=Bolsa Térmica')).toBeVisible();
  });
});

test.describe('Personalizar Flow', () => {
  test('should load personalizar page with product selection', async ({ page }) => {
    await page.goto('/personalizar');
    await expect(page.locator('h1')).toContainText('Personaliza tu peluche');
    await expect(page.locator('text=Elige tu peluche')).toBeVisible();
  });

  test('should show voice recorder section', async ({ page }) => {
    await page.goto('/personalizar');
    await expect(page.locator('text=Graba tu mensaje')).toBeVisible();
    await expect(page.locator('text=Máximo 10 segundos')).toBeVisible();
  });
});

test.describe('Checkout Flow', () => {
  test('should load checkout page', async ({ page }) => {
    await page.goto('/checkout');
    await expect(page.locator('h1')).toContainText('Checkout');
  });
});

test.describe('Mobile Responsiveness', () => {
  test('landing page should be responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('habla por ti');
    await expect(page.locator('text=Empezar ahora')).toBeVisible();
  });

  test('personalizar page should work on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/personalizar');
    await expect(page.locator('h1')).toContainText('Personaliza tu peluche');
  });
});