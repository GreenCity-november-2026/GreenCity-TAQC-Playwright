import { expect, test } from "../support/ui.fixture";

test("Eco News page should be displayed", async ({ pages, translations }) => {
  const newsListPage = pages.createNewsListPage();

  await newsListPage.open();

  await expect(newsListPage.root).toBeVisible();
  await expect(newsListPage.heading).toHaveText(translations.news.heading, {
    ignoreCase: true,
  });
});
