import { test, expect } from "../support/ui.fixture";

test("Guest filters Eco News by Ads", async ({ homePage }) => {
  const newsListPage = await homePage.header.openEcoNews();

  await expect(newsListPage.activeFilters).toHaveCount(0);

  await expect.poll(() => newsListPage.getItemsCount()).toBeGreaterThan(0);

  const beforeCount = await newsListPage.getItemsCount();

  await newsListPage.selectAdsFilter();

  await expect(newsListPage.activeAdsFilter).toBeVisible();

  await expect
    .poll(() => newsListPage.getItemsCount())
    .toBeLessThan(beforeCount);

  const afterCount = await newsListPage.getItemsCount();
  expect(afterCount).toBeGreaterThan(0);

  await expect(newsListPage.newsCards.first()).toBeVisible();

  const cardsCount = await newsListPage.newsCards.count();

  for (let i = 0; i < cardsCount; i++) {
    const newsCard = newsListPage.getCard(i);
    await expect(newsCard.adsTag).toBeVisible();
  }
});
