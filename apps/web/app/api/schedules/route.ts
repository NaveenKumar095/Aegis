import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const filePath = path.join(process.cwd(), "schedules.json");

async function readSchedules() {
  try {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch {
    await fs.writeFile(filePath, "[]");
    return [];
  }
}

export async function GET() {
  const schedules = await readSchedules();
  return NextResponse.json(schedules);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const schedules = await readSchedules();

  const schedule = {
    id: crypto.randomUUID(),
    mission: body.mission,
    recurrence: body.recurrence,
    time: body.time,
    active: true,
    createdAt: new Date().toISOString(),
  };

  schedules.unshift(schedule);

  await fs.writeFile(filePath, JSON.stringify(schedules, null, 2));

  return NextResponse.json(schedule);
}

export async function PATCH(request: NextRequest) {
  const { id } = await request.json();

  const schedules = await readSchedules();

  const updated = schedules.map((s: any) =>
    s.id === id ? { ...s, active: !s.active } : s
  );

  await fs.writeFile(filePath, JSON.stringify(updated, null, 2));

  return NextResponse.json(updated);
}

export async function DELETE(request: NextRequest) {
  const { id } = await request.json();

  const schedules = await readSchedules();

  const updated = schedules.filter((s: any) => s.id !== id);

  await fs.writeFile(filePath, JSON.stringify(updated, null, 2));

  return NextResponse.json({ success: true });
}