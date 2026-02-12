import { Page, expect } from '@playwright/test';
import { registredExistingUser } from '../utilis/test-data';

export async function loginAs(page: Page, user = registredExistingUser()) {
  await page.goto('/users/sign_in');
  await page.fill('#user_email', user.email);
  await page.fill('#user_password', user.password);
  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page.getByText('Signed in successfully.')).toBeVisible();

  return user;
}
