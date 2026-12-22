"use client";

import { mockMatches } from "@/lib/mock-data";
import MatchCard from "@/components/MatchCard";

export default function LivePage() {
  const liveMatches = mockMatches.filter((m) => m.status === "live");

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <span className="live-dot" />
          Live Matches
        </h1>
        <p className="text-sm text-[var(--muted)] mt-1">
          {liveMatches.length} games currently in play
        </p>
      </div>

      {liveMatches.length === 0 ? (
        <div className="text-center py-20 text-[var(--muted)]">
          <p className="text-4xl mb-3">⏸️</p>
          <p>No live matches at the moment</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {liveMatches.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      )}
    </div>
  );
}
