import { test, expect } from "@playwright/test";

test("Multiple Windows Flow", async ({ page, context }) => {
  // Navigate to the URL
  await page.goto("https://the-internet.herokuapp.com/");

  // Click on Multiple Windows link
  await page.getByRole("link", { name: "Multiple Windows" }).click();

  // Wait for the new page to open
  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    page.getByRole("link", { name: "Multiple Windows" }).click(),
  ]);

  // Navigate to the newly opened window and assert the title
  await newPage.waitForLoadState();
  await expect(newPage).toHaveTitle("The Internet");

  // Click the link on that window (assuming it's "Click Here")
  const [secondNewPage] = await Promise.all([
    context.waitForEvent("page"),
    newPage.getByRole("link", { name: "Click Here" }).click(),
  ]);

  // Navigate to the next window and assert the header text
  await secondNewPage.waitForLoadState();
  await expect(secondNewPage.locator("h3")).toHaveText("New Window");

  // Come back to parent window
  await page.bringToFront();
});