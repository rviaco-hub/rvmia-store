import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    app: "RVMIA Store",
    time: new Date().toISOString(),
  });
}
