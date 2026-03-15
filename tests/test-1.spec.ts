import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // Recording...await page.goto('https://katalon-demo-cura.herokuapp.com/');
  await page.getByRole('link', { name: 'Make Appointment' }).click();
  await expect(page.getByText('Please login to make')).toBeVisible();
  await page.getByLabel('Username').click();
  await page.getByLabel('Username').fill('john Doe');
  await page.getByLabel('Password').click();
  await page.getByLabel('Password').fill('ThisIsNotAPassword');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByText('Login failed! Please ensure').click();
  await expect(page.locator('#login')).toContainText('Login failed! Please ensure the username and password are valid.');
});