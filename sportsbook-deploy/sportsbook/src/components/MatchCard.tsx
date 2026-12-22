"use client";

import { Match, BetSelection, MarketType } from "@/types";
import { useBetSlip } from "@/store/BetSlipContext";

interface Props {
  match: Match;
}

export default function MatchCard({ match }: Props) {
  const { addSelection, selections } = useBetSlip();

  const isSelected = (market: MarketType, selection: string) =>
    selections.some(
      (s) =>
        s.matchId === match.id &&
        s.market === market &&
        s.selection === selection
    );

  const handleAdd = (
    market: MarketType,
    selection: string,
    odds: number,
    line?: number
  ) => {
    const sel: BetSelection = {
      id: `${match.id}-${market}-${selection}`,
      matchId: match.id,
      matchLabel: `${match.homeTeam.shortName} vs ${match.awayTeam.shortName}`,
      market,
      selection:
        selection === "home"
          ? match.homeTeam.shortName
          : selection === "away"
          ? match.awayTeam.shortName
          : selection === "draw"
          ? "Draw"
          : selection,
      odds,
      line,
      sport: match.sport,
      league: match.league,
      startTime: match.startTime,
    };
    addSelection(sel);
  };

  const formatTime = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden hover:border-[#2a3544] transition">
      {/* Header */}
      <div className="px-4 py-2.5 border-b border-[var(--border)] flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="text-[var(--muted)]">{match.league}</span>
          {match.status === "live" && (
            <span className="flex items-center gap-1 text-[var(--live)] font-semibold">
              <span className="live-dot" />
              LIVE {match.minute}&apos;
            </span>
          )}
          {match.status === "scheduled" && (
            <span className="text-[var(--muted)]">{formatTime(match.startTime)}</span>
          )}
        </div>
        {match.isFeatured && (
          <span className="text-[10px] bg-[var(--primary)]/20 text-[var(--primary)] px-2 py-0.5 rounded">
            FEATURED
          </span>
        )}
      </div>

      {/* Teams + Score */}
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-[#1a222d] flex items-center justify-center text-xs font-bold">
              {match.homeTeam.shortName.slice(0, 2)}
            </span>
            <span className="font-medium text-sm">{match.homeTeam.name}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-[#1a222d] flex items-center justify-center text-xs font-bold">
              {match.awayTeam.shortName.slice(0, 2)}
            </span>
            <span className="font-medium text-sm">{match.awayTeam.name}</span>
          </div>
        </div>

        {match.score && (
          <div className="text-right font-bold text-lg space-y-1 min-w-[40px]">
            <div>{match.score.home}</div>
            <div>{match.score.away}</div>
          </div>
        )}
      </div>

      {/* Odds */}
      <div className="px-4 pb-4 space-y-3">
        {/* 1X2 */}
        <div>
          <p className="text-[10px] text-[var(--muted)] mb-1.5 uppercase tracking-wide">
            Match Result
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              className={`odds-btn ${isSelected("moneyline", "home") ? "selected" : ""}`}
              onClick={() => handleAdd("moneyline", "home", match.odds.home)}
            >
              <div className="text-[10px] text-[var(--muted)]">1</div>
              <div>{match.odds.home.toFixed(2)}</div>
            </button>
            {match.odds.draw !== undefined && (
              <button
                className={`odds-btn ${isSelected("moneyline", "draw") ? "selected" : ""}`}
                onClick={() => handleAdd("moneyline", "draw", match.odds.draw!)}
              >
                <div className="text-[10px] text-[var(--muted)]">X</div>
                <div>{match.odds.draw.toFixed(2)}</div>
              </button>
            )}
            <button
              className={`odds-btn ${isSelected("moneyline", "away") ? "selected" : ""}`}
              onClick={() => handleAdd("moneyline", "away", match.odds.away)}
            >
              <div className="text-[10px] text-[var(--muted)]">2</div>
              <div>{match.odds.away.toFixed(2)}</div>
            </button>
          </div>
        </div>

        {/* Totals if available */}
        {match.odds.totalLine !== undefined && (
          <div>
            <p className="text-[10px] text-[var(--muted)] mb-1.5 uppercase tracking-wide">
              Total Goals {match.odds.totalLine}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                className={`odds-btn ${isSelected("total", "over") ? "selected" : ""}`}
                onClick={() =>
                  handleAdd("total", "over", match.odds.over!, match.odds.totalLine)
                }
              >
                <div className="text-[10px] text-[var(--muted)]">Over</div>
                <div>{match.odds.over?.toFixed(2)}</div>
              </button>
              <button
                className={`odds-btn ${isSelected("total", "under") ? "selected" : ""}`}
                onClick={() =>
                  handleAdd("total", "under", match.odds.under!, match.odds.totalLine)
                }
              >
                <div className="text-[10px] text-[var(--muted)]">Under</div>
                <div>{match.odds.under?.toFixed(2)}</div>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
