/**
 * CRIC IQ PLAY — Football Scoring Engine
 * Points are awarded based on real player performance in matches.
 */
export type Position = "GK" | "DEF" | "MID" | "FWD";

export interface PlayerScoreInput {
  position: Position;
  minutesPlayed: number;
  goalsScored: number;
  assists: number;
  cleanSheet: boolean;
  saves: number;
  yellowCards: number;
  redCards: number;
  bonusPoints: number;
}

export const SCORING_RULES = {
  // Appearance
  PLAYED_UNDER_60_MIN: 1,
  PLAYED_60_PLUS_MIN: 2,
  // Goals by position
  GK_GOAL: 10,
  DEF_GOAL: 6,
  MID_GOAL: 5,
  FWD_GOAL: 4,
  // Assists
  ASSIST: 3,
  // Clean sheets (60+ min played)
  GK_CLEAN_SHEET: 6,
  DEF_CLEAN_SHEET: 4,
  MID_CLEAN_SHEET: 1,
  // Saves (per 3 saves, GK only)
  SAVE_SET: 1,
  // Cards
  YELLOW_CARD: -1,
  RED_CARD: -3,
  // Bonus
  BONUS_POINT: 1,
} as const;

export function calculatePlayerPoints(player: PlayerScoreInput): number {
  let points = 0;

  // Appearance
  if (player.minutesPlayed >= 60) {
    points += SCORING_RULES.PLAYED_60_PLUS_MIN;
  } else if (player.minutesPlayed > 0) {
    points += SCORING_RULES.PLAYED_UNDER_60_MIN;
  }

  // Goals
  if (player.goalsScored > 0) {
    const goalPoints = getGoalPoints(player.position);
    points += player.goalsScored * goalPoints;
  }

  // Assists
  points += player.assists * SCORING_RULES.ASSIST;

  // Clean sheet (only if played 60+ min)
  if (player.cleanSheet && player.minutesPlayed >= 60) {
    if (player.position === "GK") {
      points += SCORING_RULES.GK_CLEAN_SHEET;
    } else if (player.position === "DEF") {
      points += SCORING_RULES.DEF_CLEAN_SHEET;
    } else if (player.position === "MID") {
      points += SCORING_RULES.MID_CLEAN_SHEET;
    }
  }

  // Saves (GK only, per 3 saves)
  if (player.position === "GK" && player.saves > 0) {
    points += Math.floor(player.saves / 3) * SCORING_RULES.SAVE_SET;
  }

  // Cards
  points += player.yellowCards * SCORING_RULES.YELLOW_CARD;
  points += player.redCards * SCORING_RULES.RED_CARD;

  // Bonus
  points += player.bonusPoints * SCORING_RULES.BONUS_POINT;

  return Math.max(0, points);
}

function getGoalPoints(position: Position): number {
  switch (position) {
    case "GK":
      return SCORING_RULES.GK_GOAL;
    case "DEF":
      return SCORING_RULES.DEF_GOAL;
    case "MID":
      return SCORING_RULES.MID_GOAL;
    case "FWD":
      return SCORING_RULES.FWD_GOAL;
    default:
      return SCORING_RULES.FWD_GOAL;
  }
}

export function getPositionLabel(position: Position): string {
  switch (position) {
    case "GK":
      return "Goalkeeper";
    case "DEF":
      return "Defender";
    case "MID":
      return "Midfielder";
    case "FWD":
      return "Forward";
    default:
      return position;
  }
}

export function getPositionColor(position: Position): string {
  switch (position) {
    case "GK":
      return "bg-yellow-100 text-yellow-800";
    case "DEF":
      return "bg-blue-100 text-blue-800";
    case "MID":
      return "bg-green-100 text-green-800";
    case "FWD":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
}
