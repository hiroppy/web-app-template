import { expect } from "@playwright/test";
import { test } from "../fixtures";

const mockatooUrl = "https://app.mockatoo.globalunderdog.com";
const email = process.env.MOCKATOO_TEST_EMAIL;
const password = process.env.MOCKATOO_TEST_PASSWORD;

test.describe("Google sign in", () => {
  test("opens the Mockatoo login page", async ({ page }) => {
    await page.goto("/signin");
    await page.getByRole("button", { name: "Sign in with Google" }).click();

    await expect(page).toHaveURL(
      (url) =>
        url.origin === new URL(mockatooUrl).origin && url.pathname === "/login",
    );
    await expect(page.locator("#email")).toBeVisible();
  });

  test("completes sign in with Google", async ({ page }) => {
    test.skip(
      !email || !password,
      "MOCKATOO_TEST_EMAIL and MOCKATOO_TEST_PASSWORD are not set",
    );

    await page.goto("/signin");
    await page.getByRole("button", { name: "Sign in with Google" }).click();
    await page.locator("#email").fill(email as string);
    await page.locator("#password").fill(password as string);
    await page.getByRole("button", { name: "Log in with password" }).click();
    await page.getByRole("button", { name: "Authorize" }).click();

    await expect(page).toHaveURL((url) => url.pathname === "/");
    await expect(page.getByRole("button", { name: "Sign out" })).toBeVisible();
  });
});
