import { test, expect } from "../support/user.fixture";

test("Saved session keeps user signed in", async ({ homePage, page }) => {
  await expect(page).toHaveURL(/#\/greenCity$/);

  await expect(homePage.header.userName).toBeVisible();
  await expect(homePage.header.signInLink).not.toBeVisible();
});
