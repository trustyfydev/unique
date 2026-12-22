export type Sport = "soccer" | "basketball" | "football" | "tennis" | "mma";

export type MarketType = "moneyline" | "spread" | "total" | "prop";

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo?: string;
}

export interface Odds {
  home: number;
  draw?: number; // soccer has draw
  away: number;
  homeSpread?: number;
  awaySpread?: number;
  totalLine?: number;
  over?: number;
  under?: number;
}

export interface Match {
  id: string;
  sport: Sport;
  league: string;
  homeTeam: Team;
  awayTeam: Team;
  startTime: string; // ISO
  status: "scheduled" | "live" | "finished" | "postponed";
  minute?: number;
  score?: {
    home: number;
    away: number;
  };
  odds: Odds;
  isFeatured?: boolean;
}

export interface BetSelection {
  id: string;
  matchId: string;
  matchLabel: string;
  market: MarketType;
  selection: string; // "home" | "draw" | "away" | "over" | "under" | player prop
  odds: number;
  line?: number;
  sport: Sport;
  league: string;
  startTime: string;
}

export interface Bet {
  id: string;
  userId: string;
  selections: BetSelection[];
  stake: number;
  potentialWin: number;
  type: "single" | "parlay";
  status: "pending" | "won" | "lost" | "void" | "cashed_out";
  placedAt: string;
  settledAt?: string;
}

export interface User {
  id: string;
  email: string;
  username: string;
  balance: number;
  currency: "USD" | "EUR" | "BTC" | "USDT";
  createdAt: string;
  role: "user" | "admin";
}

export interface Transaction {
  id: string;
  userId: string;
  type: "deposit" | "withdrawal" | "bet" | "win" | "refund";
  amount: number;
  status: "pending" | "completed" | "failed";
  createdAt: string;
  description?: string;
}
