"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { BetSelection } from "@/types";

interface BetSlipContextType {
  selections: BetSelection[];
  addSelection: (selection: BetSelection) => void;
  removeSelection: (id: string) => void;
  clearSlip: () => void;
  stake: number;
  setStake: (value: number) => void;
  potentialWin: number;
}

const BetSlipContext = createContext<BetSlipContextType | undefined>(undefined);

export function BetSlipProvider({ children }: { children: ReactNode }) {
  const [selections, setSelections] = useState<BetSelection[]>([]);
  const [stake, setStake] = useState(10);

  const addSelection = useCallback((selection: BetSelection) => {
    setSelections((prev) => {
      // Prevent duplicate same market
      const exists = prev.find(
        (s) => s.matchId === selection.matchId && s.market === selection.market && s.selection === selection.selection
      );
      if (exists) return prev;
      // Replace if same match different selection
      const filtered = prev.filter((s) => s.matchId !== selection.matchId || s.market !== selection.market);
      return [...filtered, selection];
    });
  }, []);

  const removeSelection = useCallback((id: string) => {
    setSelections((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const clearSlip = useCallback(() => {
    setSelections([]);
    setStake(10);
  }, []);

  const combinedOdds = selections.reduce((acc, s) => acc * s.odds, 1);
  const potentialWin = selections.length > 0 ? +(stake * combinedOdds).toFixed(2) : 0;

  return (
    <BetSlipContext.Provider
      value={{
        selections,
        addSelection,
        removeSelection,
        clearSlip,
        stake,
        setStake,
        potentialWin,
      }}
    >
      {children}
    </BetSlipContext.Provider>
  );
}

export function useBetSlip() {
  const context = useContext(BetSlipContext);
  if (!context) {
    throw new Error("useBetSlip must be used within a BetSlipProvider");
  }
  return context;
}
