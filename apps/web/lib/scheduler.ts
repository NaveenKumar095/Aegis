import fs from "fs/promises";
import path from "path";
import { runMission } from "./browser-worker";

const schedulesPath = path.join(process.cwd(), "schedules.json");

type Schedule = {
  id: string;
  mission: string;
  recurrence: "Once" | "Hourly" | "Daily" | "Weekly";
  time: string;
  active: boolean;
  createdAt: string;
  lastRun?: string;
};

async function readSchedules(): Promise<Schedule[]> {
  try {
    const data = await fs.readFile(schedulesPath, "utf8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function writeSchedules(data: Schedule[]) {
  await fs.writeFile(schedulesPath, JSON.stringify(data, null, 2));
}

function shouldRun(schedule: Schedule, now: Date) {
  if (!schedule.active) return false;

  if (schedule.recurrence === "Hourly") {
    if (!schedule.lastRun) return true;
    return now.getTime() - new Date(schedule.lastRun).getTime() >= 3600000;
  }

  const [hour, minute] = schedule.time.split(":").map(Number);
  const target = new Date(now);
  target.setHours(hour, minute, 0, 0);

  if (now < target) return false;

  if (schedule.lastRun) {
    const last = new Date(schedule.lastRun);

    if (schedule.recurrence === "Daily" &&
        last.toDateString() === now.toDateString()) {
      return false;
    }

    if (schedule.recurrence === "Weekly" &&
        now.getTime() - last.getTime() < 7 * 24 * 3600000) {
      return false;
    }

    if (schedule.recurrence === "Once") {
      return false;
    }
  }

  return true;
}

export async function runScheduledMissions() {
  const schedules = await readSchedules();
  const now = new Date();

  const logs: string[] = [];
  let executed = false;

  for (const schedule of schedules) {
    logs.push(`Checking ${schedule.mission} (${schedule.time})`);

    if (!shouldRun(schedule, now)) {
      logs.push("Skipped: shouldRun returned false");
      continue;
    }

    const missionId = schedule.mission.toLowerCase().replace(/\s+/g, "-");

    try {
      logs.push(`Running ${missionId}`);

      await runMission({
        id: missionId,
        name: schedule.mission,
        url: "https://www.saucedemo.com",
      });

      schedule.lastRun = now.toISOString();

      if (schedule.recurrence === "Once") {
        schedule.active = false;
      }

      executed = true;
      logs.push("Mission executed successfully");
    } catch (err: any) {
      logs.push(`ERROR: ${err?.message || String(err)}`);
      console.error(err);
    }
  }

  await writeSchedules(schedules);

  return {
    checkedAt: now.toISOString(),
    executed,
    logs,
  };
}