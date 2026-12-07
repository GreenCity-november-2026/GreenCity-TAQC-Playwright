import type { Locator, Page } from "@playwright/test";
import { BaseComponent } from "../base.component";
import type { PageFactory } from "../../page.factory";
import type { NewsDetailPage } from "../../pages/news/news-detail.page";
import { en } from "../../../config/en";

export class NewsCard extends BaseComponent {
  readonly adsTag: Locator;

  constructor(
    page: Page,
    root: Locator,
    private readonly factory: PageFactory,
  ) {
    super(page, root);

    this.adsTag = this.root
      .locator(".filter-tag")
      .getByText(en.news.filters.ads, { exact: true });
  }

  async getTitle(): Promise<string> {
    return this.root.getByRole("heading", { level: 3 }).innerText();
  }

  async open(): Promise<NewsDetailPage> {
    await this.root.getByRole("heading", { level: 3 }).click();
    return this.factory.createNewsDetailPage();
  }
}
