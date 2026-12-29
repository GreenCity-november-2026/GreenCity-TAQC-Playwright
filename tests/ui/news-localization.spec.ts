import { expect, test } from "../support/ui.fixture";

test("Search placeholder should be localized in Ukrainian", async ({
  pages,
  locale,
  translations,
}) => {
  test.skip(locale !== "uk-UA", "Ukrainian localization only");

  test.fail(
    true,
    "Known bug: Search placeholder remains in English in Ukrainian UI",
  );

  const newsListPage = pages.createNewsListPage();

  await newsListPage.open();
  await newsListPage.openSearch();

  await expect(newsListPage.searchInput).toHaveAttribute(
    "placeholder",
    translations.news.search.placeholder,
  );
});
