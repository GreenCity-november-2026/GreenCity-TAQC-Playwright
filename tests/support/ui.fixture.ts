import { test as base } from "@playwright/test";
import { testValues } from "../../src/config/test-values";
import { en } from "../../src/config/en";
import { uk } from "../../src/config/uk";
import type { HomePage } from "../../src/ui/pages/homepage/home.page";
import { PageFactory } from "../../src/ui/page.factory";

type UiFixtures = {
  pages: PageFactory;
  homePage: HomePage;
  translations: typeof en;
};

export const test = base.extend<UiFixtures>({
  page: async ({ page, locale }, use) => {
    const language = locale === "uk-UA" ? "uk" : "en";

    await page.addInitScript((language) => {
      localStorage.setItem("language", language);
      sessionStorage.removeItem("EcoNews-filter");
    }, language);

    await use(page);
  },

  pages: async ({ page, translations }, use) => {
    await use(new PageFactory(page, translations));
  },

  homePage: async ({ page, pages }, use) => {
    await page.goto(testValues.baseUiUrl);
    await use(pages.createHomePage());
  },

  translations: async ({ locale }, use) => {
    await use(locale === "uk-UA" ? uk : en);
  },
});

export { expect } from "@playwright/test";
