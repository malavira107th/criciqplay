import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();

  const users = await prisma.user.findMany({
    where: { teamsCreated: { gt: 0 } },
    select: {
      id: true,
      username: true,
      name: true,
      totalPoints: true,
      teamsCreated: true,
    },
    orderBy: [{ totalPoints: "desc" }, { teamsCreated: "desc" }],
    take: 100,
  });

  const leaderboard = users.map((user: typeof users[number], index: number) => ({
    rank: index + 1,
    userId: user.id,
    username: user.username,
    name: user.name,
    totalPoints: user.totalPoints,
    teamsCreated: user.teamsCreated,
    isCurrentUser: session?.userId === user.id,
  }));

  // Find current user's rank if they're not in top 100
  let currentUserEntry = null;
  if (session) {
    const inTop100 = leaderboard.find((e: { userId: number }) => e.userId === session.userId);
    if (!inTop100) {
      const higherCount = await prisma.user.count({
        where: { totalPoints: { gt: 0 } },
      });
      const currentUser = await prisma.user.findUnique({
        where: { id: session.userId },
        select: {
          id: true,
          username: true,
          name: true,
          totalPoints: true,
          teamsCreated: true,
        },
      });
      if (currentUser) {
        currentUserEntry = {
          rank: higherCount + 1,
          ...currentUser,
          isCurrentUser: true,
        };
      }
    }
  }

  return NextResponse.json({ leaderboard, currentUserEntry });
}
