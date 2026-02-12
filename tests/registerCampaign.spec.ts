import { test, expect } from '@playwright/test';
import { setExistingUser, getExistingUser } from './utilis/existing-user';
import { registredExistingUser } from './utilis/test-data';

test.describe('Campaign Registration', () => {

    test.only('Registred user can add a new campaign', async ({ page }) => {
        const existingUser = registredExistingUser();

        const user = existingUser;

        await page.goto('/users/sign_in');
        await page.fill('#user_email', user.email);
        await page.fill('#user_password', user.password);
        await page.getByRole('button', { name: 'Sign in' }).click();

        await expect(page.getByText('Signed in successfully.')).toBeVisible();

        await page.getByRole('link', { name: 'Campaigns' }).click();

        await page.getByRole('link', { name: 'Add New Campaign' }).click();

        //Used one css selector 
        await page.fill('input[name="campaign[name]"]', 'Test Campaign');

        await page.fill('input[name="campaign[description]"]', 'This is a test campaign description.');
        await page.getByRole('button', { name: 'Create Campaign' }).click();

        await expect(page.getByText('Campaign was successfully created.')).toBeVisible();

        await expect(page.getByRole('heading', { name: 'Test Campaign' })).toBeVisible();
});
});