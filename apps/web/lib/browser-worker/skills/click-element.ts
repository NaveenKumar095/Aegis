import { Page } from "playwright";

export async function clickElement(
  page: Page,
  selector: string
) {
  await page.waitForSelector(selector);

  await page.click(selector);
}