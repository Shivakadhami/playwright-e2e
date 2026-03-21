import { test, expect  } from "@playwright/test";

test("Should load homepage with correct title", async({page})=>{

      await page.goto('https://katalon-demo-cura.herokuapp.com/')

      await expect(page).toHaveTitle("CURA Healthcare Service")
      await expect(page.locator('//h1')).toHaveText("CURA Healthcare Service")

});

test("should do something", { tag: ["@smoke"] }, async ({ page }) => {
      console.log("This is my second test")

});
test.only("should demo locators", async ({ page }) => {


      await page.goto('https://katalon-demo-cura.herokuapp.com/');
      let Appointment=  page.getByRole('link', { name: 'Make Appointment' })

       await Appointment.click();
      await expect(page.getByText('Please login to make')).toBeVisible();
      
 page.getByRole('heading', { name: 'We Care About Your Health' })
});
  
