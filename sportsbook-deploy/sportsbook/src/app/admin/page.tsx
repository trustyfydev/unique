"use client";

export default function AdminPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Admin Panel</h1>
        <p className="text-sm text-[var(--muted)] mt-1">
          Demo admin overview · Simulated data only
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Users", value: "1,284" },
          { label: "Open Bets", value: "342" },
          { label: "Volume (24h)", value: "$48,920" },
          { label: "GGR (24h)", value: "$3,210" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4"
          >
            <p className="text-xs text-[var(--muted)] mb-1">{stat.label}</p>
            <p className="text-xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5">
        <h2 className="font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {[
            "Manage Matches",
            "Settle Pending Bets",
            "User Management",
            "Risk Limits",
            "Promo Codes",
            "Reports",
          ].map((action) => (
            <button
              key={action}
              className="py-3 px-4 bg-[var(--background)] border border-[var(--border)] rounded-lg text-sm hover:border-[var(--primary)] transition text-left"
            >
              {action}
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5">
        <h2 className="font-semibold mb-4">Recent Activity</h2>
        <div className="space-y-3 text-sm">
          {[
            { time: "2 min ago", text: "User DemoPlayer placed $25 single on MCI" },
            { time: "8 min ago", text: "Bet #b2 settled as WON · $42.30 paid" },
            { time: "15 min ago", text: "New user registered: player_992" },
            { time: "32 min ago", text: "Live match RMA vs BAR score updated 1-1" },
            { time: "1h ago", text: "Admin adjusted limits on Champions League" },
          ].map((item, i) => (
            <div key={i} className="flex gap-3">
              <span className="text-[var(--muted)] w-20 shrink-0">{item.time}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-center text-[var(--muted)]">
        This is a frontend demo only. No real backend, payments or user data.
      </p>
    </div>
  );
}
