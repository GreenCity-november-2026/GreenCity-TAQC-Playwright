import { test as base } from "@playwright/test";
import { PageFactory } from "../../src/ui/page.factory";
import type { HomePage } from "../../src/ui/pages/homepage/home.page";
import { testValues } from "../../src/config/test-values";

type UserFixtures = {
  pages: PageFactory;
  homePage: HomePage;
};

export const test = base.extend<UserFixtures>({
  storageState: "playwright/.auth/user.json",

  pages: async ({ page }, use) => {
    await use(new PageFactory(page));
  },

  homePage: async ({ page, pages }, use) => {
    await page.goto(testValues.baseUiUrl);
    await use(pages.createHomePage());
  },
});

export { expect } from "@playwright/test";
