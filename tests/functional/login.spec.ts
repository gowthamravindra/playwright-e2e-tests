import { test, expect } from "@playwright/test";

test.describe("Login Functionality", () => {
  test.beforeEach("Go to login page", async ({ page }) => {
    await page.goto(
      "https://qa.taxilla.com/auth?redirectURL=https:%2F%2Fqa.taxilla.com%2Fredirect%3FreturnPage%3D%2Fcategory&stateId=17975066588289619616681111179&clientId=ef2f3d37-6562-4ead-86c0-cf30728e9bcd",
    );

    await expect(page).toHaveTitle("enComply");

    await expect(page.locator("//strong").first()).toHaveText("Sign In");

    await expect(
      page.getByRole("button", { description: "Submit", exact: true }),
    ).toContainText("Submit");
  });

  test("Login Should be sucessful", async ({ page }) => {
    await page.getByRole("textbox", { name: "User Id" }).click();
    await page.getByRole("textbox", { name: "User Id" }).fill("org364user");
    await page.getByRole("textbox", { name: "Password" }).click();
    await page.getByRole("textbox", { name: "Password" }).fill("Test@123");
    await page.getByRole("button", { name: "Submit" }).click();
    await page.locator("#mat-mdc-form-field-label-6").click;
    await page.locator("#mat-mdc-form-field-label-6").fill("test");
    await page.getByText("Last four digits of your").click();
    await page.locator("#mat-mdc-form-field-label-7").click;
    await page.locator("#mat-mdc-form-field-label-7").fill("test");
    await page
      .locator("#submitBtn")
      .getByRole("button", { name: "Submit" })
      .click();
  });
  test("Login Should be unsucessful", async ({ page }) => {
    await page.getByRole("textbox", { name: "User Id" }).click();
    await page.getByRole("textbox", { name: "User Id" }).fill("org364user");
    await page.getByRole("textbox", { name: "Password" }).click();
    await page.getByRole("textbox", { name: "Password" }).fill("Test");
    await page.getByRole("button", { name: "Submit" }).click();
  });
});
