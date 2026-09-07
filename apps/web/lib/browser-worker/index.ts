import { chromium } from "playwright";
import fs from "fs/promises";
import path from "path";
import { Mission } from "../missions";
import { plans } from "../plan";
import { typeText } from "./skills/type-text";
import { clickElement } from "./skills/click-element";
import { waitForURL } from "./skills/wait-url";

type MissionInput = Partial<Mission> & {
  id: string;
  name: string;
  startUrl?: string;
  url?: string;
};

export async function runMission(mission: MissionInput) {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  const logs: string[] = [];
  const startedAt = Date.now();

  try {
    logs.push("Launching browser...");

    const targetUrl = mission.startUrl ?? mission.url;

    if (!targetUrl) {
      throw new Error("Mission URL is missing.");
    }

    await page.goto(targetUrl, { waitUntil: "networkidle" });
    logs.push("Opening website...");

    const plan = plans[mission.id];

    if (plan) {
      for (const step of plan.steps) {
        switch (step.type) {
          case "type":
            await typeText(page, step.selector, step.value);
            break;

          case "click":
            await clickElement(page, step.selector);
            break;

          case "wait-url":
            await waitForURL(page, step.value);
            break;
        }
      }
    }

    const pageTitle = await page.title();
    const currentUrl = page.url();

    logs.push("Capturing evidence...");

    // Save inside apps/web/evidence
    const evidenceDir = path.join(process.cwd(), "evidence");
    await fs.mkdir(evidenceDir, { recursive: true });

    const fileName = `${mission.id}-${Date.now()}.png`;
    const screenshotPath = path.join(evidenceDir, fileName);

    await page.screenshot({
      path: screenshotPath,
      fullPage: true,
    });

    // Also copy into public/evidence for browser access
    const publicDir = path.join(process.cwd(), "public", "evidence");
    await fs.mkdir(publicDir, { recursive: true });

    await fs.copyFile(screenshotPath, path.join(publicDir, fileName));

    logs.push(`Evidence saved: ${fileName}`);
    logs.push("Mission completed.");

    return {
      success: true,
      mission: mission.name,
      pageTitle,
      currentUrl,
      durationMs: Date.now() - startedAt,
      screenshot: fileName,
      screenshotPath: fileName,
      logs,
    };
  } finally {
    await browser.close();
  }
}