import { Locator, Page } from "@playwright/test";
import { GreenCityPage } from "../green-city.page";
import type { PageFactory } from "../../page.factory";
import { NewsCard } from "../../components/news/news-card.component";
import { en } from "../../../config/en";

export class NewsListPage extends GreenCityPage {
  readonly root: Locator;
  readonly heading: Locator;
  readonly newsCards: Locator;
  readonly createNewsButton: Locator;
  readonly adsFilter: Locator;
  readonly activeAdsFilter: Locator;
  readonly activeFilters: Locator;
  readonly itemsCount: Locator;
  readonly searchIcon: Locator;
  readonly searchInput: Locator;
  readonly clearSearchIcon: Locator;
  readonly emptyStateTitle: Locator;
  readonly emptyStateDescription: Locator;

  constructor(
    page: Page,
    private readonly factory: PageFactory,
  ) {
    super(page, factory);

    this.root = page.locator("app-news-list");
    this.heading = this.root.locator("h1.main-header");
    this.createNewsButton = this.root.locator("#create-button");
    this.newsCards = this.root.locator("ul[aria-label='news list'] > li");
    this.adsFilter = this.root.getByRole("button", {
      name: en.news.filters.ads,
      exact: true,
    });
    this.activeAdsFilter = this.adsFilter.locator(".global-tag-clicked");
    this.activeFilters = this.root.locator(
      '[aria-label="filter by items"] .global-tag-clicked',
    );
    this.itemsCount = this.root.locator("app-remaining-count h2");
    this.searchIcon = this.root.locator(".search-img");

    this.searchInput = this.root.getByPlaceholder(en.news.search.placeholder);

    this.clearSearchIcon = this.root.locator('img[alt="cancel search"]');

    this.emptyStateTitle = this.root
      .locator("app-no-data")
      .getByRole("heading", {
        name: en.news.emptyState.title,
      });

    this.emptyStateDescription = this.root
      .locator("app-no-data")
      .getByText(en.news.emptyState.description, {
        exact: true,
      });
  }

  async open(): Promise<void> {
    await this.page.goto("/#/greenCity/news");
  }

  getFirstCard(): NewsCard {
    return new NewsCard(this.page, this.newsCards.first(), this.factory);
  }

  getCard(index: number): NewsCard {
    return new NewsCard(this.page, this.newsCards.nth(index), this.factory);
  }

  async selectAdsFilter(): Promise<void> {
    await this.adsFilter.click();
  }

  async getItemsCount(): Promise<number> {
    const text = await this.itemsCount.innerText();
    return parseInt(text, 10);
  }

  async openSearch(): Promise<void> {
    await this.searchIcon.click();
  }

  async searchNews(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }

  async clearSearch(): Promise<void> {
    await this.clearSearchIcon.click();
  }
}
