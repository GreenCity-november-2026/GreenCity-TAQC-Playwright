import { expect, test } from "../support/ui.fixture";

test.describe("Eco News Navigation", () => {
  test("Guest opens Eco News from the header", async ({
    homePage,
    page,
    translations,
  }) => {
    const newsListPage = await homePage.header.openEcoNews();

    await expect(page).toHaveURL(/#\/greenCity\/news$/);

    await expect(newsListPage.heading).toHaveText(translations.news.heading, {
      ignoreCase: true,
    });

    await expect(newsListPage.newsCards.first()).toBeVisible();

    await expect(newsListPage.createNewsButton).toHaveCount(0);
  });
});
