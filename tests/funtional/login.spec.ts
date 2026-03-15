
import { test, expect } from "@playwright/test";
test.describe("Login functionality", () => {

    test.beforeEach("go the the login page",async({page})=>{
         //launch the application
    await page.goto('https://katalon-demo-cura.herokuapp.com/')
    await expect(page).toHaveTitle("CURA Healthcare Service")
    await expect(page.locator('//h1')).toHaveText("CURA Healthcare Service")
     await page.locator("//a[text()='Make Appointment']").click()

    })
    test("should login successfully", async ({ page }) => {
    // suceess login to the application
    await page.locator("#txt-username").type("John Doe")
    await page.locator("#txt-password").type("ThisIsNotAPassword")
    await page.locator("#btn-login").click()
    //assertion
    await expect(page.locator("//h2")).toHaveText("Make Appointment")
})

test("should prevent login with incorrect credentials", async ({ page }) => {
    // unsuccessful login to the application
    await page.locator("#txt-username").type("John smith ")
    await page.locator("#txt-password").type("ThisIsNotAPassword")
    await page.locator("#btn-login").click()
    //assertion
  
    await expect(page.locator('#login')).toContainText('Login failed! Please ensure the username and password are valid.');
})
})

