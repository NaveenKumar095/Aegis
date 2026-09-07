import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ file: string }> }
) {
  try {
    const { file } = await params;

    // process.cwd() is already apps/web
    const filePath = path.join(process.cwd(), "evidence", file);

    await fs.access(filePath);
    const image = await fs.readFile(filePath);

    return new NextResponse(image, {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Evidence not found" }, { status: 404 });
  }
}