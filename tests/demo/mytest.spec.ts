import { test, expect } from "@playwright/test";

test("Should load home page with correct title", async ({ page }) => {
  await page.goto("https://qa.taxilla.com/auth?redirectURL=https:%2F%2Fqa.taxilla.com%2Fredirect%3FreturnPage%3D%2Fcategory&stateId=17975066588289619616681111179&clientId=ef2f3d37-6562-4ead-86c0-cf30728e9bcd");

  await expect(page).toHaveTitle("enComply");

  await expect(page.locator("//strong").first()).toHaveText("Sign In");
});
