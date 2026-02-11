import { test, expect } from '@playwright/test';

test('Health Check app loads' , async ({ page }) => {
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);

    await expect(page).toHaveTitle('Povio')
});