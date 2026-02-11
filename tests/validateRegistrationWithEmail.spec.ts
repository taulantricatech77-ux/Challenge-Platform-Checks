import { test, expect } from '@playwright/test';
import { generateUser } from './utilis/test-data';
import { getExistingUser, setExistingUser } from './utilis/existing-user';

test.describe.serial('User registration', () => {

  test('Register with new email', async ({ page }) => {
    const user = generateUser();
    setExistingUser(user);

    await page.goto('/');
    await page.click('text=Sign Up');
    await page.fill('#user_name', user.firstName);
    await page.fill('#user_email', user.email);
    await page.fill('#user_password', user.password);
    await page.fill('#user_password_confirmation', user.password);
    await page.getByRole('button', { name: 'Sign up' }).click();

    await expect(page.getByText('Welcome! You have signed up successfully.')).toBeVisible();
  });

  test('Register with existing email', async ({ page }) => {
    const user = getExistingUser();

    await page.goto('/');
    await page.click('text=Sign Up');
    await page.fill('#user_name', user.firstName);
    await page.fill('#user_email', user.email);
    await page.fill('#user_password', user.password);
    await page.fill('#user_password_confirmation', user.password);
    await page.getByRole('button', { name: 'Sign up' }).click();

    await expect(page.getByText('Email has already been taken')).toBeVisible();
  });

});
