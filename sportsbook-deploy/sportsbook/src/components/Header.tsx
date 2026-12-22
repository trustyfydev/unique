"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [balance] = useState(1000); // Demo balance
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[var(--card)] border-b border-[var(--border)]">
      <div className="flex items-center justify-between px-4 md:px-6 h-14">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="text-[var(--primary)] text-2xl">⚽</span>
          <span>
            Grok<span className="text-[var(--primary)]">Sports</span>
          </span>
          <span className="text-xs font-normal text-[var(--muted)] ml-1 hidden sm:inline">
            DEMO
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-[var(--primary)] transition">
            Soccer
          </Link>
          <Link href="/live" className="hover:text-[var(--primary)] transition flex items-center gap-1.5">
            <span className="live-dot" />
            Live
          </Link>
          <Link href="/my-bets" className="hover:text-[var(--primary)] transition">
            My Bets
          </Link>
          <Link href="/wallet" className="hover:text-[var(--primary)] transition">
            Wallet
          </Link>
          <Link href="/admin" className="hover:text-[var(--primary)] transition text-[var(--muted)]">
            Admin
          </Link>
        </nav>

        {/* Balance + Auth */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-xs text-[var(--muted)]">Balance</span>
            <span className="font-semibold text-[var(--primary)]">
              ${balance.toFixed(2)}
            </span>
          </div>
          <button className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-black font-semibold text-sm px-4 py-1.5 rounded-md transition">
            Deposit
          </button>
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--card)] px-4 py-3 space-y-2">
          <Link href="/" className="block py-2" onClick={() => setMenuOpen(false)}>
            Soccer
          </Link>
          <Link href="/live" className="block py-2" onClick={() => setMenuOpen(false)}>
            Live
          </Link>
          <Link href="/my-bets" className="block py-2" onClick={() => setMenuOpen(false)}>
            My Bets
          </Link>
          <Link href="/wallet" className="block py-2" onClick={() => setMenuOpen(false)}>
            Wallet
          </Link>
          <Link href="/admin" className="block py-2 text-[var(--muted)]" onClick={() => setMenuOpen(false)}>
            Admin
          </Link>
        </div>
      )}
    </header>
  );
}
