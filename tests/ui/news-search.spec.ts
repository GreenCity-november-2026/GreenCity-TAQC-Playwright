import { test, expect } from "../support/ui.fixture";

test("Guest searches Eco News by keyword", async ({ homePage, page }) => {
  const newsListPage = await homePage.header.openEcoNews();
  const query = "Lviv";

  await expect(newsListPage.newsCards.first()).toBeVisible();
  await newsListPage.openSearch();
  await expect(newsListPage.searchInput).toBeVisible();

  await newsListPage.searchNews(query);

  await expect(page).toHaveURL(/#\/greenCity\/news$/);

  await expect
    .poll(async () => {
      const title = await newsListPage.getFirstCard().getTitle();
      return title.toLowerCase();
    })
    .toContain(query.toLowerCase());

  const resultsCount = await newsListPage.getItemsCount();
  expect(resultsCount).toBeGreaterThan(0);

  const cardsCount = await newsListPage.newsCards.count();

  expect(cardsCount).toBeGreaterThan(0);

  for (let i = 0; i < cardsCount; i++) {
    const title = await newsListPage.getCard(i).getTitle();

    expect(title.toLowerCase()).toContain(query.toLowerCase());
  }
});

test("Guest sees empty state when no news matches search", async ({
  homePage,
  page,
  translations,
}) => {
  const newsListPage = await homePage.header.openEcoNews();

  await expect(newsListPage.newsCards.first()).toBeVisible();
  await newsListPage.openSearch();
  await newsListPage.searchNews("zzzz-no-such-news");

  await expect(page).toHaveURL(/#\/greenCity\/news$/);

  await expect(newsListPage.emptyStateTitle).toBeVisible();
  await expect(newsListPage.emptyStateDescription).toBeVisible();
  await expect(newsListPage.emptyStateDescription).toHaveText(
    translations.news.emptyState.description,
  );

  await expect(newsListPage.itemsCount).toHaveText(
    translations.news.itemsFound(0),
  );
  await expect(newsListPage.newsCards).toHaveCount(0);
});

test("Guest clears Eco News search", async ({
  homePage,
  page,
  translations,
}) => {
  const newsListPage = await homePage.header.openEcoNews();

  await newsListPage.openSearch();
  await newsListPage.searchNews("zzzz-no-such-news");

  await expect(newsListPage.itemsCount).toHaveText(
    translations.news.itemsFound(0),
  );

  await newsListPage.clearSearch();

  await expect(newsListPage.searchInput).toHaveValue("");
  await expect(page).toHaveURL(/#\/greenCity\/news$/);

  await expect.poll(() => newsListPage.getItemsCount()).toBeGreaterThan(0);

  await expect(newsListPage.newsCards.first()).toBeVisible();
});
