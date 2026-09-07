import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const historyPath = path.join(process.cwd(), "history.json");

async function readHistory() {
  try {
    const file = await fs.readFile(historyPath, "utf8");
    return JSON.parse(file);
  } catch {
    return [];
  }
}

export async function GET() {
  return NextResponse.json(await readHistory());
}

export async function DELETE(request: NextRequest) {
  const { id } = await request.json().catch(() => ({}));

  if (!id) {
    await fs.writeFile(historyPath, "[]", "utf8");
    return NextResponse.json({ success: true });
  }

  const history = await readHistory();
  const updated = history.filter((run: any) => run.id !== id);

  await fs.writeFile(historyPath, JSON.stringify(updated, null, 2), "utf8");

  return NextResponse.json({ success: true });
}