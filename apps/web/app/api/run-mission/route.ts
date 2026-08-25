import { NextResponse } from "next/server";
import { chromium } from "playwright";

export async function POST() {
  const browser = await chromium.launch({
    headless: false,
  });

  const page = await browser.newPage();

  await page.goto("https://www.saucedemo.com");

  await page.waitForTimeout(3000);

  await browser.close();

  return NextResponse.json({
    success: true,
    message: "Scout completed its first mission.",
  });
}