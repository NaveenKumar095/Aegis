import { Page } from "playwright";

export async function waitForURL(
  page: Page,
  expected: string
) {
  await page.waitForURL(`**${expected}**`);
}