import { mkdir } from "node:fs/promises";
import { test, expect } from "@playwright/test";
import { PageFactory } from "../src/ui/page.factory";
import { testValues } from "../src/config/test-values";

test("authenticate user", async ({ page }) => {
  const email = process.env.USER_EMAIL;
  const password = process.env.USER_PASSWORD;

  if (!email || !password) {
    throw new Error("USER_EMAIL and USER_PASSWORD are required");
  }

  const pages = new PageFactory(page);

  await page.goto(testValues.baseUiUrl);

  const authModal = await pages.createHomePage().header.openSignIn();
  await authModal.signIn(email, password);

  await expect(page).toHaveURL(/#\/greenCity\/profile\/[^/?#]+(?:\?.*)?$/);

  await mkdir("playwright/.auth", { recursive: true });

  await page.context().storageState({
    path: "playwright/.auth/user.json",
  });
});
