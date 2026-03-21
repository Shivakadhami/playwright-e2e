import { test, expect } from '@playwright/test';
test.describe('Make appointment functionality', () => {
    test.beforeEach("login with valid credentials", async ({ page }) => {
     await page.goto('https://katalon-demo-cura.herokuapp.com/')
    await expect(page).toHaveTitle("CURA Healthcare Service")
    await expect(page.locator('//h1')).toHaveText("CURA Healthcare Service")
     await page.locator("//a[text()='Make Appointment']").click()

    // suceess login to the application
    await page.locator("#txt-username").type("John Doe")
    await page.locator("#txt-password").type("ThisIsNotAPassword")
    await page.locator("#btn-login").click()
    })
})
test('test', async ({ page }) => {
  await page.getByLabel('Facility').selectOption('Seoul CURA Healthcare Center');
  await page.getByRole('checkbox', { name: 'Apply for hospital readmission' }).check();
  await page.getByRole('radio', { name: 'Medicaid' }).check();
  //date picker
  await page.locator('span').click();
  await page.getByRole('cell', { name: '20' }).click();
  //comment s bbox 
  await page.getByRole('textbox', { name: 'Comment' }).click();
  await page.getByRole('textbox', { name: 'Comment' }).fill('this is multiline comments please add more line here you have any feedback please write here');
  await page.getByRole('button', { name: 'Book Appointment' }).click();
  await expect(page.locator('h2')).toContainText('Appointment Confirmation');
  await page.getByText('Please be informed that your').click();
  await expect(page.locator('#summary')).toContainText('Please be informed that your appointment has been booked as following:');
  await page.getByRole('link', { name: 'Go to Homepage' }).click();
});