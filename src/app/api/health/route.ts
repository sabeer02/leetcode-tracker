import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const deep = request.nextUrl.searchParams.get("deep") === "true";

  if (deep) {
    try {
      await prisma.$queryRaw`SELECT 1`;
      return NextResponse.json({ status: "ok", db: "connected" }, { status: 200 });
    } catch (error) {
      console.error("Health check DB error:", error);
      return NextResponse.json({ status: "degraded", db: "disconnected" }, { status: 503 });
    }
  }

  return NextResponse.json({ status: "ok" }, { status: 200 });
}
