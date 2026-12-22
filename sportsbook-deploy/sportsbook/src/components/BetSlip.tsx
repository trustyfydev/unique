"use client";

import { useBetSlip } from "@/store/BetSlipContext";

export default function BetSlip() {
  const {
    selections,
    removeSelection,
    clearSlip,
    stake,
    setStake,
    potentialWin,
  } = useBetSlip();

  const isParlay = selections.length > 1;
  const combinedOdds = selections.reduce((acc, s) => acc * s.odds, 1);

  const placeBet = () => {
    if (selections.length === 0 || stake <= 0) return;
    // Demo only - just clear and show alert
    alert(
      `DEMO BET PLACED!\n\nType: ${isParlay ? "Parlay" : "Single"}\nStake: $${stake}\nPotential Win: $${potentialWin}\n\n(This is simulated money only)`
    );
    clearSlip();
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-[var(--border)] flex items-center justify-between">
        <h2 className="font-semibold text-lg">Bet Slip</h2>
        {selections.length > 0 && (
          <button
            onClick={clearSlip}
            className="text-xs text-[var(--muted)] hover:text-[var(--danger)]"
          >
            Clear
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {selections.length === 0 ? (
          <div className="text-center text-[var(--muted)] py-12">
            <p className="text-4xl mb-3">🎫</p>
            <p className="text-sm">Your bet slip is empty</p>
            <p className="text-xs mt-1">Click odds to add selections</p>
          </div>
        ) : (
          selections.map((sel) => (
            <div
              key={sel.id}
              className="bg-[var(--background)] rounded-lg p-3 border border-[var(--border)] relative"
            >
              <button
                onClick={() => removeSelection(sel.id)}
                className="absolute top-2 right-2 text-[var(--muted)] hover:text-[var(--danger)] text-sm"
              >
                ✕
              </button>
              <p className="text-xs text-[var(--muted)] mb-1">
                {sel.league} · {sel.market.toUpperCase()}
              </p>
              <p className="text-sm font-medium pr-6">{sel.matchLabel}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-sm text-[var(--primary)] font-semibold">
                  {sel.selection}
                  {sel.line !== undefined ? ` ${sel.line > 0 ? "+" : ""}${sel.line}` : ""}
                </span>
                <span className="font-bold">{sel.odds.toFixed(2)}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {selections.length > 0 && (
        <div className="p-4 border-t border-[var(--border)] space-y-3 bg-[var(--card)]">
          {isParlay && (
            <div className="flex justify-between text-sm">
              <span className="text-[var(--muted)]">Parlay Odds</span>
              <span className="font-bold">{combinedOdds.toFixed(2)}</span>
            </div>
          )}

          <div>
            <label className="text-xs text-[var(--muted)] block mb-1">
              Stake ($)
            </label>
            <input
              type="number"
              min={1}
              value={stake}
              onChange={(e) => setStake(Number(e.target.value) || 0)}
              className="w-full bg-[var(--background)] border border-[var(--border)] rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[var(--primary)]"
            />
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-[var(--muted)]">Potential Win</span>
            <span className="text-lg font-bold text-[var(--primary)]">
              ${potentialWin.toFixed(2)}
            </span>
          </div>

          <button
            onClick={placeBet}
            className="w-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-black font-bold py-3 rounded-md transition"
          >
            Place {isParlay ? "Parlay" : "Bet"}
          </button>

          <p className="text-[10px] text-center text-[var(--muted)]">
            Simulated money only · Demo mode
          </p>
        </div>
      )}
    </div>
  );
}
