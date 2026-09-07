import { NextResponse } from "next/server";
import { runScheduledMissions } from "../../../lib/scheduler";

export async function GET() {
  const result = await runScheduledMissions();

  return NextResponse.json(result);
}