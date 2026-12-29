import { expect, test } from "../support/ui.fixture";

test("logo should be displayed on the home page", async ({
  homePage,
  translations,
}) => {
  await expect(homePage.header.logo).toBeVisible();

  await expect(homePage.header.signInLink).toBeVisible();
  await expect(homePage.header.signInLink).toHaveText(translations.auth.signIn);
});
