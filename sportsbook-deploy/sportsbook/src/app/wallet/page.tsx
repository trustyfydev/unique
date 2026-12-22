"use client";

import { useState } from "react";

export default function WalletPage() {
  const [balance, setBalance] = useState(1000);
  const [amount, setAmount] = useState(50);
  const [action, setAction] = useState<"deposit" | "withdraw">("deposit");

  const handleAction = () => {
    if (amount <= 0) return;
    if (action === "deposit") {
      setBalance((b) => b + amount);
      alert(`DEMO: Deposited $${amount}. New balance: $${(balance + amount).toFixed(2)}`);
    } else {
      if (amount > balance) {
        alert("Insufficient balance");
        return;
      }
      setBalance((b) => b - amount);
      alert(`DEMO: Withdrew $${amount}. New balance: $${(balance - amount).toFixed(2)}`);
    }
  };

  const transactions = [
    { id: 1, type: "deposit", amount: 500, date: "2026-12-20", status: "completed" },
    { id: 2, type: "bet", amount: -25, date: "2026-12-21", status: "completed" },
    { id: 3, type: "win", amount: 48.75, date: "2026-12-21", status: "completed" },
    { id: 4, type: "deposit", amount: 200, date: "2026-12-19", status: "completed" },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Wallet</h1>
        <p className="text-sm text-[var(--muted)] mt-1">
          Simulated balance · Demo mode only
        </p>
      </div>

      {/* Balance Card */}
      <div className="bg-gradient-to-br from-[#0d2818] to-[var(--card)] border border-[var(--primary)]/30 rounded-2xl p-6 text-center">
        <p className="text-sm text-[var(--muted)] mb-1">Available Balance</p>
        <p className="text-4xl font-bold text-[var(--primary)]">
          ${balance.toFixed(2)}
        </p>
        <p className="text-xs text-[var(--muted)] mt-2">USD · Simulated</p>
      </div>

      {/* Deposit / Withdraw */}
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 space-y-4">
        <div className="flex gap-2">
          <button
            onClick={() => setAction("deposit")}
            className={`flex-1 py-2 rounded-md font-medium text-sm transition ${
              action === "deposit"
                ? "bg-[var(--primary)] text-black"
                : "bg-[var(--background)] border border-[var(--border)]"
            }`}
          >
            Deposit
          </button>
          <button
            onClick={() => setAction("withdraw")}
            className={`flex-1 py-2 rounded-md font-medium text-sm transition ${
              action === "withdraw"
                ? "bg-[var(--danger)] text-white"
                : "bg-[var(--background)] border border-[var(--border)]"
            }`}
          >
            Withdraw
          </button>
        </div>

        <div>
          <label className="text-xs text-[var(--muted)] block mb-1">Amount (USD)</label>
          <input
            type="number"
            min={1}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value) || 0)}
            className="w-full bg-[var(--background)] border border-[var(--border)] rounded-md px-3 py-2.5 text-sm focus:outline-none focus:border-[var(--primary)]"
          />
        </div>

        <div className="flex gap-2">
          {[25, 50, 100, 250].map((v) => (
            <button
              key={v}
              onClick={() => setAmount(v)}
              className="flex-1 py-1.5 text-xs rounded border border-[var(--border)] hover:border-[var(--primary)]"
            >
              ${v}
            </button>
          ))}
        </div>

        <button
          onClick={handleAction}
          className={`w-full py-3 rounded-md font-bold transition ${
            action === "deposit"
              ? "bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-black"
              : "bg-[var(--danger)] hover:bg-red-600 text-white"
          }`}
        >
          {action === "deposit" ? "Deposit" : "Withdraw"} ${amount}
        </button>

        <p className="text-[10px] text-center text-[var(--muted)]">
          This is simulated money only. No real funds are moved.
        </p>
      </div>

      {/* Transaction History */}
      <div>
        <h2 className="font-semibold mb-3">Recent Transactions</h2>
        <div className="space-y-2">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between bg-[var(--card)] border border-[var(--border)] rounded-lg px-4 py-3 text-sm"
            >
              <div>
                <span className="capitalize font-medium">{tx.type}</span>
                <span className="text-[var(--muted)] text-xs ml-2">{tx.date}</span>
              </div>
              <span
                className={
                  tx.amount > 0 ? "text-[var(--primary)] font-semibold" : "font-semibold"
                }
              >
                {tx.amount > 0 ? "+" : ""}
                ${Math.abs(tx.amount).toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
