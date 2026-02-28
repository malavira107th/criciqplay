import { NextRequest, NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const createTeamSchema = z.object({
  matchId: z.number().int().positive(),
  name: z.string().min(3).max(50),
  playerIds: z.array(z.number().int().positive()).length(11),
});

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const teams = await prisma.team.findMany({
    where: { userId: session.userId },
    include: {
      match: {
        select: {
          id: true,
          homeTeam: true,
          awayTeam: true,
          league: true,
          matchDate: true,
          status: true,
        },
      },
      players: {
        include: {
          player: {
            select: {
              id: true,
              name: true,
              position: true,
              teamName: true,
              totalPoints: true,
            },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ teams });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = createTeamSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { matchId, name, playerIds } = parsed.data;

  // Verify match exists and is upcoming
  const match = await prisma.match.findUnique({ where: { id: matchId } });
  if (!match) {
    return NextResponse.json({ error: "Match not found" }, { status: 404 });
  }
  if (match.status !== "UPCOMING") {
    return NextResponse.json(
      { error: "Teams can only be created for upcoming matches" },
      { status: 400 }
    );
  }

  // Check if user already has a team for this match
  const existingTeam = await prisma.team.findUnique({
    where: { userId_matchId: { userId: session.userId, matchId } },
  });
  if (existingTeam) {
    return NextResponse.json(
      { error: "You already have a team for this match" },
      { status: 409 }
    );
  }

  // Verify all players belong to this match
  const players = await prisma.player.findMany({
    where: { id: { in: playerIds }, matchId },
  });
  if (players.length !== 11) {
    return NextResponse.json(
      { error: "All 11 players must be from this match" },
      { status: 400 }
    );
  }

  // Validate formation: exactly 1 GK, at least 3 DEF, at least 2 MID, at least 1 FWD
  const positionCounts = players.reduce(
    (acc: Record<string, number>, p: typeof players[number]) => {
      acc[p.position] = (acc[p.position] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  if ((positionCounts["GK"] ?? 0) !== 1) {
    return NextResponse.json(
      { error: "Team must have exactly 1 goalkeeper" },
      { status: 400 }
    );
  }
  if ((positionCounts["DEF"] ?? 0) < 3) {
    return NextResponse.json(
      { error: "Team must have at least 3 defenders" },
      { status: 400 }
    );
  }
  if ((positionCounts["MID"] ?? 0) < 2) {
    return NextResponse.json(
      { error: "Team must have at least 2 midfielders" },
      { status: 400 }
    );
  }
  if ((positionCounts["FWD"] ?? 0) < 1) {
    return NextResponse.json(
      { error: "Team must have at least 1 forward" },
      { status: 400 }
    );
  }

  // Create team and team players in a transaction
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const team = await prisma.$transaction(async (tx: any) => {
    const newTeam = await tx.team.create({
      data: {
        userId: session.userId,
        matchId,
        name,
        players: {
          create: playerIds.map((playerId) => ({ playerId })),
        },
      },
      include: {
        players: { include: { player: true } },
        match: true,
      },
    });

    // Increment user's teamsCreated count
    await tx.user.update({
      where: { id: session.userId },
      data: { teamsCreated: { increment: 1 } },
    });

    return newTeam;
  });

  return NextResponse.json({ team }, { status: 201 });
}
