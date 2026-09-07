import { Page } from "playwright";

export async function typeText(
  page: Page,
  selector: string,
  text: string
) {
  await page.waitForSelector(selector);

  await page.fill(selector, text);
}