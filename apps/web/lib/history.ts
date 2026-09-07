import fs from "fs/promises";
import path from "path";

export type MissionHistoryItem = {
  id: string;
  mission: string;
  status: "SUCCESS" | "FAILED";
  durationMs: number;
  timestamp: string;
  screenshot: string;
};

const HISTORY_FILE = path.join(process.cwd(), "history.json");

export async function addHistory(item: MissionHistoryItem) {
  let history: MissionHistoryItem[] = [];

  try {
    history = JSON.parse(await fs.readFile(HISTORY_FILE, "utf8"));
  } catch {}

  history.unshift(item);
  history = history.slice(0, 10);

  await fs.writeFile(HISTORY_FILE, JSON.stringify(history, null, 2));
}

export async function getHistory() {
  try {
    return JSON.parse(await fs.readFile(HISTORY_FILE, "utf8"));
  } catch {
    return [];
  }
}