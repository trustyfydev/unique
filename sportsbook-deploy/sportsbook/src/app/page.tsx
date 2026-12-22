"use client";

import { useState, useMemo } from "react";
import { mockMatches } from "@/lib/mock-data";
import MatchCard from "@/components/MatchCard";

export default function HomePage() {
  const [filter, setFilter] = useState<"all" | "live" | "upcoming">("all");
  const [league, setLeague] = useState<string>("all");

  const leagues = useMemo(() => {
    const set = new Set(mockMatches.map((m) => m.league));
    return ["all", ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    return mockMatches.filter((m) => {
      if (filter === "live" && m.status !== "live") return false;
      if (filter === "upcoming" && m.status !== "scheduled") return false;
      if (league !== "all" && m.league !== league) return false;
      return true;
    });
  }, [filter, league]);

  const liveCount = mockMatches.filter((m) => m.status === "live").length;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Soccer Markets</h1>
          <p className="text-sm text-[var(--muted)] mt-1">
            {liveCount > 0 ? (
              <span className="text-[var(--live)] font-medium">
                {liveCount} live now
              </span>
            ) : (
              "Upcoming matches"
            )}{" "}
            · Demo mode with simulated money
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {(["all", "live", "upcoming"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              filter === f
                ? "bg-[var(--primary)] text-black"
                : "bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)]"
            }`}
          >
            {f === "all" ? "All" : f === "live" ? "🔴 Live" : "Upcoming"}
          </button>
        ))}

        <div className="w-px bg-[var(--border)] mx-1 hidden sm:block" />

        {leagues.map((l) => (
          <button
            key={l}
            onClick={() => setLeague(l)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
              league === l
                ? "bg-[var(--accent)] text-white"
                : "bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)]"
            }`}
          >
            {l === "all" ? "All Leagues" : l}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-[var(--muted)]">
          <p className="text-4xl mb-3">📭</p>
          <p>No matches found for this filter</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      )}

      <div className="text-center text-xs text-[var(--muted)] pt-8 pb-4">
        GrokSports Demo · Simulated money only · Not a real gambling site
      </div>
    </div>
  );
}
