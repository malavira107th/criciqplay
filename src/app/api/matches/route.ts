import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import prisma from "@/lib/prisma";

export async function GET() {
  const matches = await prisma.match.findMany({
    orderBy: { matchDate: "asc" },
    include: {
      _count: {
        select: { players: true, teams: true },
      },
    },
  });

  return NextResponse.json({ matches });
}
