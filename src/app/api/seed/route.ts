import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import prisma from "@/lib/prisma";

const DEMO_MATCHES = [
  {
    homeTeam: "Manchester City",
    awayTeam: "Arsenal",
    league: "Premier League",
    venue: "Etihad Stadium, Manchester",
    matchDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    status: "UPCOMING" as const,
    players: [
      // Manchester City
      { name: "Ederson", teamName: "Manchester City", position: "GK" as const, jerseyNumber: 31, seasonGoals: 0, seasonAssists: 0, seasonAppearances: 28, form: 7.2 },
      { name: "Kyle Walker", teamName: "Manchester City", position: "DEF" as const, jerseyNumber: 2, seasonGoals: 1, seasonAssists: 3, seasonAppearances: 26, form: 7.0 },
      { name: "Rúben Dias", teamName: "Manchester City", position: "DEF" as const, jerseyNumber: 3, seasonGoals: 2, seasonAssists: 1, seasonAppearances: 27, form: 7.8 },
      { name: "Manuel Akanji", teamName: "Manchester City", position: "DEF" as const, jerseyNumber: 25, seasonGoals: 1, seasonAssists: 0, seasonAppearances: 24, form: 7.1 },
      { name: "Josko Gvardiol", teamName: "Manchester City", position: "DEF" as const, jerseyNumber: 24, seasonGoals: 4, seasonAssists: 2, seasonAppearances: 28, form: 7.6 },
      { name: "Rodri", teamName: "Manchester City", position: "MID" as const, jerseyNumber: 16, seasonGoals: 3, seasonAssists: 5, seasonAppearances: 25, form: 8.1 },
      { name: "Kevin De Bruyne", teamName: "Manchester City", position: "MID" as const, jerseyNumber: 17, seasonGoals: 5, seasonAssists: 12, seasonAppearances: 20, form: 8.5 },
      { name: "Bernardo Silva", teamName: "Manchester City", position: "MID" as const, jerseyNumber: 20, seasonGoals: 4, seasonAssists: 6, seasonAppearances: 28, form: 7.9 },
      { name: "Phil Foden", teamName: "Manchester City", position: "MID" as const, jerseyNumber: 47, seasonGoals: 10, seasonAssists: 7, seasonAppearances: 27, form: 8.3 },
      { name: "Erling Haaland", teamName: "Manchester City", position: "FWD" as const, jerseyNumber: 9, seasonGoals: 22, seasonAssists: 4, seasonAppearances: 26, form: 9.0 },
      { name: "Jeremy Doku", teamName: "Manchester City", position: "FWD" as const, jerseyNumber: 11, seasonGoals: 5, seasonAssists: 8, seasonAppearances: 24, form: 7.7 },
      // Arsenal
      { name: "David Raya", teamName: "Arsenal", position: "GK" as const, jerseyNumber: 22, seasonGoals: 0, seasonAssists: 0, seasonAppearances: 28, form: 7.5 },
      { name: "Ben White", teamName: "Arsenal", position: "DEF" as const, jerseyNumber: 4, seasonGoals: 1, seasonAssists: 4, seasonAppearances: 26, form: 7.4 },
      { name: "William Saliba", teamName: "Arsenal", position: "DEF" as const, jerseyNumber: 12, seasonGoals: 2, seasonAssists: 1, seasonAppearances: 28, form: 8.0 },
      { name: "Gabriel Magalhães", teamName: "Arsenal", position: "DEF" as const, jerseyNumber: 6, seasonGoals: 5, seasonAssists: 0, seasonAppearances: 27, form: 7.8 },
      { name: "Oleksandr Zinchenko", teamName: "Arsenal", position: "DEF" as const, jerseyNumber: 35, seasonGoals: 0, seasonAssists: 3, seasonAppearances: 22, form: 7.0 },
      { name: "Thomas Partey", teamName: "Arsenal", position: "MID" as const, jerseyNumber: 5, seasonGoals: 1, seasonAssists: 2, seasonAppearances: 20, form: 7.2 },
      { name: "Martin Ødegaard", teamName: "Arsenal", position: "MID" as const, jerseyNumber: 8, seasonGoals: 8, seasonAssists: 9, seasonAppearances: 27, form: 8.6 },
      { name: "Declan Rice", teamName: "Arsenal", position: "MID" as const, jerseyNumber: 41, seasonGoals: 6, seasonAssists: 7, seasonAppearances: 28, form: 8.2 },
      { name: "Bukayo Saka", teamName: "Arsenal", position: "FWD" as const, jerseyNumber: 7, seasonGoals: 14, seasonAssists: 10, seasonAppearances: 28, form: 9.1 },
      { name: "Leandro Trossard", teamName: "Arsenal", position: "FWD" as const, jerseyNumber: 19, seasonGoals: 8, seasonAssists: 5, seasonAppearances: 26, form: 7.8 },
      { name: "Kai Havertz", teamName: "Arsenal", position: "FWD" as const, jerseyNumber: 29, seasonGoals: 11, seasonAssists: 4, seasonAppearances: 27, form: 7.9 },
    ],
  },
  {
    homeTeam: "Real Madrid",
    awayTeam: "Barcelona",
    league: "La Liga",
    venue: "Santiago Bernabéu, Madrid",
    matchDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
    status: "UPCOMING" as const,
    players: [
      // Real Madrid
      { name: "Thibaut Courtois", teamName: "Real Madrid", position: "GK" as const, jerseyNumber: 1, seasonGoals: 0, seasonAssists: 0, seasonAppearances: 20, form: 8.0 },
      { name: "Dani Carvajal", teamName: "Real Madrid", position: "DEF" as const, jerseyNumber: 2, seasonGoals: 1, seasonAssists: 3, seasonAppearances: 18, form: 7.5 },
      { name: "Éder Militão", teamName: "Real Madrid", position: "DEF" as const, jerseyNumber: 3, seasonGoals: 1, seasonAssists: 0, seasonAppearances: 22, form: 7.3 },
      { name: "Antonio Rüdiger", teamName: "Real Madrid", position: "DEF" as const, jerseyNumber: 22, seasonGoals: 2, seasonAssists: 1, seasonAppearances: 25, form: 7.6 },
      { name: "Ferland Mendy", teamName: "Real Madrid", position: "DEF" as const, jerseyNumber: 23, seasonGoals: 0, seasonAssists: 2, seasonAppearances: 20, form: 7.0 },
      { name: "Aurélien Tchouaméni", teamName: "Real Madrid", position: "MID" as const, jerseyNumber: 18, seasonGoals: 2, seasonAssists: 3, seasonAppearances: 24, form: 7.4 },
      { name: "Luka Modrić", teamName: "Real Madrid", position: "MID" as const, jerseyNumber: 10, seasonGoals: 3, seasonAssists: 6, seasonAppearances: 26, form: 7.9 },
      { name: "Jude Bellingham", teamName: "Real Madrid", position: "MID" as const, jerseyNumber: 5, seasonGoals: 16, seasonAssists: 8, seasonAppearances: 27, form: 9.2 },
      { name: "Federico Valverde", teamName: "Real Madrid", position: "MID" as const, jerseyNumber: 15, seasonGoals: 5, seasonAssists: 7, seasonAppearances: 28, form: 8.0 },
      { name: "Vinícius Júnior", teamName: "Real Madrid", position: "FWD" as const, jerseyNumber: 7, seasonGoals: 18, seasonAssists: 9, seasonAppearances: 27, form: 9.0 },
      { name: "Kylian Mbappé", teamName: "Real Madrid", position: "FWD" as const, jerseyNumber: 9, seasonGoals: 20, seasonAssists: 6, seasonAppearances: 26, form: 9.1 },
      // Barcelona
      { name: "Marc-André ter Stegen", teamName: "Barcelona", position: "GK" as const, jerseyNumber: 1, seasonGoals: 0, seasonAssists: 0, seasonAppearances: 10, form: 7.0 },
      { name: "Jules Koundé", teamName: "Barcelona", position: "DEF" as const, jerseyNumber: 23, seasonGoals: 2, seasonAssists: 4, seasonAppearances: 26, form: 7.8 },
      { name: "Pau Cubarsí", teamName: "Barcelona", position: "DEF" as const, jerseyNumber: 34, seasonGoals: 1, seasonAssists: 0, seasonAppearances: 25, form: 8.0 },
      { name: "Iñigo Martínez", teamName: "Barcelona", position: "DEF" as const, jerseyNumber: 5, seasonGoals: 1, seasonAssists: 0, seasonAppearances: 22, form: 7.2 },
      { name: "Alejandro Balde", teamName: "Barcelona", position: "DEF" as const, jerseyNumber: 3, seasonGoals: 1, seasonAssists: 5, seasonAppearances: 24, form: 7.6 },
      { name: "Frenkie de Jong", teamName: "Barcelona", position: "MID" as const, jerseyNumber: 21, seasonGoals: 2, seasonAssists: 4, seasonAppearances: 20, form: 7.5 },
      { name: "Pedri", teamName: "Barcelona", position: "MID" as const, jerseyNumber: 8, seasonGoals: 4, seasonAssists: 7, seasonAppearances: 22, form: 8.3 },
      { name: "Gavi", teamName: "Barcelona", position: "MID" as const, jerseyNumber: 6, seasonGoals: 3, seasonAssists: 5, seasonAppearances: 18, form: 7.9 },
      { name: "Lamine Yamal", teamName: "Barcelona", position: "FWD" as const, jerseyNumber: 27, seasonGoals: 12, seasonAssists: 11, seasonAppearances: 28, form: 9.0 },
      { name: "Raphinha", teamName: "Barcelona", position: "FWD" as const, jerseyNumber: 11, seasonGoals: 15, seasonAssists: 8, seasonAppearances: 27, form: 8.8 },
      { name: "Robert Lewandowski", teamName: "Barcelona", position: "FWD" as const, jerseyNumber: 9, seasonGoals: 19, seasonAssists: 5, seasonAppearances: 26, form: 8.7 },
    ],
  },
  {
    homeTeam: "Bayern Munich",
    awayTeam: "Borussia Dortmund",
    league: "Bundesliga",
    venue: "Allianz Arena, Munich",
    matchDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
    status: "UPCOMING" as const,
    players: [
      { name: "Manuel Neuer", teamName: "Bayern Munich", position: "GK" as const, jerseyNumber: 1, seasonGoals: 0, seasonAssists: 0, seasonAppearances: 24, form: 7.8 },
      { name: "Noussair Mazraoui", teamName: "Bayern Munich", position: "DEF" as const, jerseyNumber: 40, seasonGoals: 1, seasonAssists: 2, seasonAppearances: 22, form: 7.2 },
      { name: "Dayot Upamecano", teamName: "Bayern Munich", position: "DEF" as const, jerseyNumber: 2, seasonGoals: 1, seasonAssists: 0, seasonAppearances: 23, form: 7.0 },
      { name: "Min-jae Kim", teamName: "Bayern Munich", position: "DEF" as const, jerseyNumber: 3, seasonGoals: 2, seasonAssists: 0, seasonAppearances: 25, form: 7.5 },
      { name: "Alphonso Davies", teamName: "Bayern Munich", position: "DEF" as const, jerseyNumber: 19, seasonGoals: 1, seasonAssists: 5, seasonAppearances: 24, form: 7.8 },
      { name: "Joshua Kimmich", teamName: "Bayern Munich", position: "MID" as const, jerseyNumber: 6, seasonGoals: 3, seasonAssists: 9, seasonAppearances: 26, form: 8.2 },
      { name: "Leon Goretzka", teamName: "Bayern Munich", position: "MID" as const, jerseyNumber: 8, seasonGoals: 4, seasonAssists: 4, seasonAppearances: 22, form: 7.6 },
      { name: "Jamal Musiala", teamName: "Bayern Munich", position: "MID" as const, jerseyNumber: 42, seasonGoals: 11, seasonAssists: 8, seasonAppearances: 27, form: 8.9 },
      { name: "Leroy Sané", teamName: "Bayern Munich", position: "FWD" as const, jerseyNumber: 10, seasonGoals: 9, seasonAssists: 7, seasonAppearances: 24, form: 8.0 },
      { name: "Harry Kane", teamName: "Bayern Munich", position: "FWD" as const, jerseyNumber: 9, seasonGoals: 24, seasonAssists: 8, seasonAppearances: 28, form: 9.2 },
      { name: "Serge Gnabry", teamName: "Bayern Munich", position: "FWD" as const, jerseyNumber: 7, seasonGoals: 7, seasonAssists: 5, seasonAppearances: 22, form: 7.5 },
      { name: "Gregor Kobel", teamName: "Borussia Dortmund", position: "GK" as const, jerseyNumber: 1, seasonGoals: 0, seasonAssists: 0, seasonAppearances: 26, form: 7.6 },
      { name: "Julian Ryerson", teamName: "Borussia Dortmund", position: "DEF" as const, jerseyNumber: 26, seasonGoals: 1, seasonAssists: 2, seasonAppearances: 24, form: 7.0 },
      { name: "Nico Schlotterbeck", teamName: "Borussia Dortmund", position: "DEF" as const, jerseyNumber: 4, seasonGoals: 2, seasonAssists: 1, seasonAppearances: 25, form: 7.3 },
      { name: "Mats Hummels", teamName: "Borussia Dortmund", position: "DEF" as const, jerseyNumber: 15, seasonGoals: 1, seasonAssists: 2, seasonAppearances: 23, form: 7.4 },
      { name: "Ian Maatsen", teamName: "Borussia Dortmund", position: "DEF" as const, jerseyNumber: 28, seasonGoals: 2, seasonAssists: 4, seasonAppearances: 24, form: 7.5 },
      { name: "Emre Can", teamName: "Borussia Dortmund", position: "MID" as const, jerseyNumber: 23, seasonGoals: 2, seasonAssists: 2, seasonAppearances: 22, form: 7.1 },
      { name: "Marcel Sabitzer", teamName: "Borussia Dortmund", position: "MID" as const, jerseyNumber: 20, seasonGoals: 4, seasonAssists: 5, seasonAppearances: 25, form: 7.7 },
      { name: "Julian Brandt", teamName: "Borussia Dortmund", position: "MID" as const, jerseyNumber: 10, seasonGoals: 6, seasonAssists: 8, seasonAppearances: 26, form: 8.0 },
      { name: "Donyell Malen", teamName: "Borussia Dortmund", position: "FWD" as const, jerseyNumber: 21, seasonGoals: 10, seasonAssists: 6, seasonAppearances: 25, form: 7.8 },
      { name: "Niclas Füllkrug", teamName: "Borussia Dortmund", position: "FWD" as const, jerseyNumber: 14, seasonGoals: 12, seasonAssists: 3, seasonAppearances: 24, form: 8.0 },
      { name: "Karim Adeyemi", teamName: "Borussia Dortmund", position: "FWD" as const, jerseyNumber: 27, seasonGoals: 8, seasonAssists: 4, seasonAppearances: 22, form: 7.6 },
    ],
  },
  {
    homeTeam: "Liverpool",
    awayTeam: "Chelsea",
    league: "Premier League",
    venue: "Anfield, Liverpool",
    matchDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    status: "COMPLETED" as const,
    homeScore: 3,
    awayScore: 1,
    players: [
      { name: "Alisson Becker", teamName: "Liverpool", position: "GK" as const, jerseyNumber: 1, seasonGoals: 0, seasonAssists: 0, seasonAppearances: 27, form: 8.0, minutesPlayed: 90, goalsScored: 0, assists: 0, cleanSheet: false, saves: 4, yellowCards: 0, redCards: 0, bonusPoints: 1, totalPoints: 5 },
      { name: "Trent Alexander-Arnold", teamName: "Liverpool", position: "DEF" as const, jerseyNumber: 66, seasonGoals: 3, seasonAssists: 12, seasonAppearances: 26, form: 8.5, minutesPlayed: 90, goalsScored: 0, assists: 2, cleanSheet: false, saves: 0, yellowCards: 0, redCards: 0, bonusPoints: 2, totalPoints: 10 },
      { name: "Virgil van Dijk", teamName: "Liverpool", position: "DEF" as const, jerseyNumber: 4, seasonGoals: 3, seasonAssists: 1, seasonAppearances: 28, form: 8.2, minutesPlayed: 90, goalsScored: 1, assists: 0, cleanSheet: false, saves: 0, yellowCards: 0, redCards: 0, bonusPoints: 1, totalPoints: 11 },
      { name: "Ibrahima Konaté", teamName: "Liverpool", position: "DEF" as const, jerseyNumber: 5, seasonGoals: 1, seasonAssists: 0, seasonAppearances: 24, form: 7.5, minutesPlayed: 90, goalsScored: 0, assists: 0, cleanSheet: false, saves: 0, yellowCards: 1, redCards: 0, bonusPoints: 0, totalPoints: 1 },
      { name: "Andrew Robertson", teamName: "Liverpool", position: "DEF" as const, jerseyNumber: 26, seasonGoals: 1, seasonAssists: 6, seasonAppearances: 25, form: 7.6, minutesPlayed: 90, goalsScored: 0, assists: 1, cleanSheet: false, saves: 0, yellowCards: 0, redCards: 0, bonusPoints: 0, totalPoints: 5 },
      { name: "Alexis Mac Allister", teamName: "Liverpool", position: "MID" as const, jerseyNumber: 10, seasonGoals: 5, seasonAssists: 6, seasonAppearances: 27, form: 8.0, minutesPlayed: 90, goalsScored: 1, assists: 0, cleanSheet: false, saves: 0, yellowCards: 0, redCards: 0, bonusPoints: 1, totalPoints: 8 },
      { name: "Dominik Szoboszlai", teamName: "Liverpool", position: "MID" as const, jerseyNumber: 8, seasonGoals: 4, seasonAssists: 5, seasonAppearances: 26, form: 7.8, minutesPlayed: 90, goalsScored: 0, assists: 1, cleanSheet: false, saves: 0, yellowCards: 0, redCards: 0, bonusPoints: 0, totalPoints: 5 },
      { name: "Ryan Gravenberch", teamName: "Liverpool", position: "MID" as const, jerseyNumber: 38, seasonGoals: 2, seasonAssists: 3, seasonAppearances: 25, form: 7.7, minutesPlayed: 90, goalsScored: 0, assists: 0, cleanSheet: false, saves: 0, yellowCards: 0, redCards: 0, bonusPoints: 0, totalPoints: 2 },
      { name: "Mohamed Salah", teamName: "Liverpool", position: "FWD" as const, jerseyNumber: 11, seasonGoals: 20, seasonAssists: 14, seasonAppearances: 28, form: 9.3, minutesPlayed: 90, goalsScored: 2, assists: 0, cleanSheet: false, saves: 0, yellowCards: 0, redCards: 0, bonusPoints: 3, totalPoints: 14 },
      { name: "Darwin Núñez", teamName: "Liverpool", position: "FWD" as const, jerseyNumber: 9, seasonGoals: 12, seasonAssists: 5, seasonAppearances: 24, form: 7.9, minutesPlayed: 75, goalsScored: 0, assists: 0, cleanSheet: false, saves: 0, yellowCards: 0, redCards: 0, bonusPoints: 0, totalPoints: 1 },
      { name: "Luis Díaz", teamName: "Liverpool", position: "FWD" as const, jerseyNumber: 7, seasonGoals: 11, seasonAssists: 6, seasonAppearances: 26, form: 8.1, minutesPlayed: 90, goalsScored: 0, assists: 0, cleanSheet: false, saves: 0, yellowCards: 0, redCards: 0, bonusPoints: 0, totalPoints: 2 },
      { name: "Robert Sánchez", teamName: "Chelsea", position: "GK" as const, jerseyNumber: 1, seasonGoals: 0, seasonAssists: 0, seasonAppearances: 24, form: 6.8, minutesPlayed: 90, goalsScored: 0, assists: 0, cleanSheet: false, saves: 3, yellowCards: 0, redCards: 0, bonusPoints: 0, totalPoints: 3 },
      { name: "Reece James", teamName: "Chelsea", position: "DEF" as const, jerseyNumber: 24, seasonGoals: 1, seasonAssists: 3, seasonAppearances: 18, form: 7.3, minutesPlayed: 90, goalsScored: 0, assists: 0, cleanSheet: false, saves: 0, yellowCards: 1, redCards: 0, bonusPoints: 0, totalPoints: 1 },
      { name: "Levi Colwill", teamName: "Chelsea", position: "DEF" as const, jerseyNumber: 26, seasonGoals: 1, seasonAssists: 1, seasonAppearances: 25, form: 7.2, minutesPlayed: 90, goalsScored: 0, assists: 0, cleanSheet: false, saves: 0, yellowCards: 0, redCards: 0, bonusPoints: 0, totalPoints: 2 },
      { name: "Trevoh Chalobah", teamName: "Chelsea", position: "DEF" as const, jerseyNumber: 14, seasonGoals: 0, seasonAssists: 0, seasonAppearances: 20, form: 6.9, minutesPlayed: 90, goalsScored: 0, assists: 0, cleanSheet: false, saves: 0, yellowCards: 0, redCards: 0, bonusPoints: 0, totalPoints: 2 },
      { name: "Ben Chilwell", teamName: "Chelsea", position: "DEF" as const, jerseyNumber: 21, seasonGoals: 1, seasonAssists: 2, seasonAppearances: 16, form: 7.0, minutesPlayed: 90, goalsScored: 0, assists: 0, cleanSheet: false, saves: 0, yellowCards: 0, redCards: 0, bonusPoints: 0, totalPoints: 2 },
      { name: "Moises Caicedo", teamName: "Chelsea", position: "MID" as const, jerseyNumber: 25, seasonGoals: 2, seasonAssists: 3, seasonAppearances: 26, form: 7.5, minutesPlayed: 90, goalsScored: 0, assists: 0, cleanSheet: false, saves: 0, yellowCards: 1, redCards: 0, bonusPoints: 0, totalPoints: 1 },
      { name: "Enzo Fernández", teamName: "Chelsea", position: "MID" as const, jerseyNumber: 8, seasonGoals: 3, seasonAssists: 5, seasonAppearances: 25, form: 7.4, minutesPlayed: 90, goalsScored: 0, assists: 1, cleanSheet: false, saves: 0, yellowCards: 0, redCards: 0, bonusPoints: 0, totalPoints: 5 },
      { name: "Cole Palmer", teamName: "Chelsea", position: "MID" as const, jerseyNumber: 20, seasonGoals: 16, seasonAssists: 10, seasonAppearances: 27, form: 9.0, minutesPlayed: 90, goalsScored: 1, assists: 0, cleanSheet: false, saves: 0, yellowCards: 0, redCards: 0, bonusPoints: 2, totalPoints: 9 },
      { name: "Nicolas Jackson", teamName: "Chelsea", position: "FWD" as const, jerseyNumber: 15, seasonGoals: 13, seasonAssists: 4, seasonAppearances: 26, form: 7.8, minutesPlayed: 90, goalsScored: 0, assists: 0, cleanSheet: false, saves: 0, yellowCards: 0, redCards: 0, bonusPoints: 0, totalPoints: 2 },
      { name: "Raheem Sterling", teamName: "Chelsea", position: "FWD" as const, jerseyNumber: 7, seasonGoals: 5, seasonAssists: 4, seasonAppearances: 20, form: 7.0, minutesPlayed: 75, goalsScored: 0, assists: 0, cleanSheet: false, saves: 0, yellowCards: 0, redCards: 0, bonusPoints: 0, totalPoints: 1 },
      { name: "Noni Madueke", teamName: "Chelsea", position: "FWD" as const, jerseyNumber: 11, seasonGoals: 8, seasonAssists: 5, seasonAppearances: 24, form: 7.6, minutesPlayed: 90, goalsScored: 0, assists: 0, cleanSheet: false, saves: 0, yellowCards: 0, redCards: 0, bonusPoints: 0, totalPoints: 2 },
    ],
  },
];

export async function POST() {
  // Check if already seeded
  const matchCount = await prisma.match.count();
  if (matchCount > 0) {
    return NextResponse.json({ message: "Database already seeded" });
  }

  for (const matchData of DEMO_MATCHES) {
    const { players, ...matchFields } = matchData;
    const match = await prisma.match.create({
      data: {
        ...matchFields,
        players: {
          create: players.map((p) => ({
            name: p.name,
            teamName: p.teamName,
            position: p.position,
            jerseyNumber: p.jerseyNumber,
            seasonGoals: p.seasonGoals,
            seasonAssists: p.seasonAssists,
            seasonAppearances: p.seasonAppearances,
            form: p.form,
            minutesPlayed: (p as { minutesPlayed?: number }).minutesPlayed ?? 0,
            goalsScored: (p as { goalsScored?: number }).goalsScored ?? 0,
            assists: (p as { assists?: number }).assists ?? 0,
            cleanSheet: (p as { cleanSheet?: boolean }).cleanSheet ?? false,
            saves: (p as { saves?: number }).saves ?? 0,
            yellowCards: (p as { yellowCards?: number }).yellowCards ?? 0,
            redCards: (p as { redCards?: number }).redCards ?? 0,
            bonusPoints: (p as { bonusPoints?: number }).bonusPoints ?? 0,
            totalPoints: (p as { totalPoints?: number }).totalPoints ?? 0,
          })),
        },
      },
    });
    console.log(`Seeded match: ${match.homeTeam} vs ${match.awayTeam}`);
  }

  return NextResponse.json({ success: true, message: "Demo data seeded successfully" });
}
