import { NextRequest, NextResponse } from "next/server";
import { missions } from "../../../lib/missions";
import { runMission } from "../../../lib/browser-worker";
import { addHistory } from "../../../lib/history";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const mission =
      body.mission === "verify-login"
        ? missions.verifyLogin
        : missions.verifyCheckout;

    const result = await runMission(mission);

    await addHistory({
      id: crypto.randomUUID(),
      mission: result.mission,
      status: result.success ? "SUCCESS" : "FAILED",
      durationMs: result.durationMs,
      timestamp: new Date().toISOString(),
      screenshot: result.screenshotPath,
    });

    console.log("History saved");

    return NextResponse.json({
      success: result.success,
      mission: result.mission,
      pageTitle: result.pageTitle,
      currentUrl: result.currentUrl,
      durationMs: result.durationMs,
      screenshot: result.screenshotPath,
      logs: result.logs,
    });
  } catch (error) {
    console.error("Run mission error:", error);

    return NextResponse.json(
      {
        success: false,
        error: String(error),
        logs: ["Mission failed."],
      },
      { status: 500 }
    );
  }
}