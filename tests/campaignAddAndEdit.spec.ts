import { test, expect } from '@playwright/test';
import { loginAs } from './helpers/auth';

test.describe('Campaign add and destroy', () => {
  let campaignName: string;
  let updatedName: string;

  test('Registered user can add and edit a campaign', async ({ page }) => {
    const user = await loginAs(page);

    campaignName = `Test Campaign ${Date.now()}`;
    updatedName = `Updated Campaign ${Date.now()}`;
    const campaignDescription = 'This is a test campaign description.';
    const updatedDescription = 'Updated description';

    await page.getByRole('link', { name: 'Campaigns' }).click();

    await page.getByRole('link', { name: 'Add New Campaign' }).click();
    await page.fill('input[name="campaign[name]"]', campaignName);
    await page.fill('input[name="campaign[description]"]', campaignDescription);
    await page.getByRole('button', { name: 'Create Campaign' }).click();

    await expect(page.getByText('Campaign was successfully created.')).toBeVisible();
    await expect(page.getByRole('row', { name: campaignName })).toBeVisible();

    await page.getByRole('row', { name: campaignName }).getByRole('link', { name: 'Edit' }).click();
    await page.fill('input[name="campaign[name]"]', updatedName);
    await page.fill('input[name="campaign[description]"]', updatedDescription);
    await page.getByRole('button', { name: 'Update Campaign' }).click();

    await expect(page.getByText('Campaign was successfully updated.')).toBeVisible();
    await expect(page.getByRole('row', { name: updatedName })).toBeVisible();
  });

  test.afterEach(async ({ page }) => {
    if (!updatedName) return;

    await page.goto('/campaigns');

    const row = page.getByRole('row', { name: updatedName });
    if (await row.isVisible().catch(() => false)) {
      page.once('dialog', async dialog => {
        await dialog.accept();
      });
      await row.getByRole('link', { name: 'Destroy' }).click();
      await expect(page.getByText('Campaign was successfully destroyed.')).toBeVisible();
    }
  });
});
