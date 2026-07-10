export interface Team {
  name: string;
  shortName: string;
  logoUrl: string;
}

export interface BatsmanScore {
  name: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  dismissal: string;
  isBatting: boolean;
  battingOrder: number;
  strikeRate: number;
}

export interface BowlerScore {
  name: string;
  overs: number;
  maidens: number;
  runs: number;
  wickets: number;
  isBowling: boolean;
  economy: number;
}

export interface Extras {
  wides: number;
  noBalls: number;
  legByes: number;
  byes: number;
  total: number;
}

export interface FallOfWicket {
  wicketNumber: number;
  score: number;
  overs: number;
  batsmanName: string;
}

export interface Scorecard {
  batsmen: BatsmanScore[];
  bowlers: BowlerScore[];
  extras: Extras;
  fallOfWickets: FallOfWicket[];
}

export interface Innings {
  inningsNumber: number;
  battingTeamShortName: string;
  bowlingTeamShortName: string;
  runs: number;
  wickets: number;
  overs: number;
  isCompleted: boolean;
  scorecard: Scorecard;
}

export interface Match {
  id: string;
  team1: Team;
  team2: Team;
  tossWinner: string;
  tossDecision: string;
  seriesName: string;
  venue: string;
  matchType: string;
  status: string;
  statusMessage: string;
  oversLimit: number;
  innings: Innings[];
  currentInningsIndex: number;
}

export interface CommentaryEntry {
  id: string;
  matchId: string;
  over: number;
  batsman: string;
  bowler: string;
  runs: number;
  isWicket: boolean;
  wicketDetail: string;
  isBoundary: boolean;
  boundaryType: number;
  commentaryText: string;
  timestamp: string;
}
export interface PlayerStats {
  id: number;
  playerId: number;
  matchFormat: string; // "Test", "ODI", "T20"
  matches: number;
  innings: number;
  runs: number;
  highestScore: number;
  highestScoreNotOut: boolean;
  average: number;
  strikeRate: number;
  hundreds: number;
  fifties: number;
  fours: number;
  sixes: number;
  wickets: number;
  bestBowlingWickets: number;
  bestBowlingRuns: number;
  bowlingAverage: number;
  economy: number;
  bowlingStrikeRate: number;
  fiveWickets: number;
}

export interface Player {
  id: number;
  fullName: string;
  birthDate: string;
  birthPlace: string;
  battingStyle: string;
  bowlingStyle: string;
  playerRole: string;
  bioDescription: string;
  imageUrl: string;
  teamShortName: string;
  stats: PlayerStats[];
}

export interface NewsArticle {
  id: number;
  title: string;
  content: string;
  category: string;
  publishedAt: string;
  author: string;
  imageUrl: string;
}

