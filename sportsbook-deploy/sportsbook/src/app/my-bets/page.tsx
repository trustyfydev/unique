"use client";

import { useState } from "react";

// Demo bets
const demoBets = [
  {
    id: "b1",
    type: "single",
    status: "pending",
    stake: 25,
    potentialWin: 48.75,
    placedAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    selections: [
      {
        match: "MCI vs ARS",
        selection: "Manchester City",
        odds: 1.95,
        market: "Moneyline",
      },
    ],
  },
  {
    id: "b2",
    type: "parlay",
    status: "won",
    stake: 10,
    potentialWin: 42.3,
    placedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    settledAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    selections: [
      { match: "RMA vs BAR", selection: "Draw", odds: 3.40, market: "Moneyline" },
      { match: "LIV vs CHE", selection: "Liverpool", odds: 1.35, market: "Moneyline" },
    ],
  },
  {
    id: "b3",
    type: "single",
    status: "lost",
    stake: 50,
    potentialWin: 115,
    placedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    settledAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
    selections: [
      { match: "INT vs MIL", selection: "Inter Milan", odds: 2.30, market: "Moneyline" },
    ],
  },
];

export default function MyBetsPage() {
  const [filter, setFilter] = useState<"all" | "pending" | "won" | "lost">("all");

  const filtered = demoBets.filter((b) =>
    filter === "all" ? true : b.status === filter
  );

  const statusColor = (s: string) => {
    if (s === "won") return "text-[var(--primary)]";
    if (s === "lost") return "text-[var(--danger)]";
    if (s === "pending") return "text-yellow-400";
    return "text-[var(--muted)]";
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">My Bets</h1>
        <p className="text-sm text-[var(--muted)] mt-1">
          Track your open and settled bets (demo data)
        </p>
      </div>

      <div className="flex gap-2">
        {(["all", "pending", "won", "lost"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition ${
              filter === f
                ? "bg-[var(--primary)] text-black"
                : "bg-[var(--card)] border border-[var(--border)]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((bet) => (
          <div
            key={bet.id}
            className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-semibold text-[var(--muted)]">
                  {bet.type}
                </span>
                <span className={`text-sm font-bold uppercase ${statusColor(bet.status)}`}>
                  {bet.status}
                </span>
              </div>
              <span className="text-xs text-[var(--muted)]">
                {new Date(bet.placedAt).toLocaleString()}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              {bet.selections.map((sel, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <div>
                    <span className="text-[var(--muted)]">{sel.match}</span>
                    <span className="mx-2">·</span>
                    <span className="font-medium">{sel.selection}</span>
                  </div>
                  <span className="font-semibold">{sel.odds.toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-[var(--border)] text-sm">
              <div>
                <span className="text-[var(--muted)]">Stake: </span>
                <span className="font-semibold">${bet.stake.toFixed(2)}</span>
              </div>
              <div>
                <span className="text-[var(--muted)]">
                  {bet.status === "won" ? "Won: " : "To Win: "}
                </span>
                <span className="font-bold text-[var(--primary)]">
                  ${bet.potentialWin.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
