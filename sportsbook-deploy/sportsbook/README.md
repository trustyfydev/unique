# GrokSports – Soccer Sportsbook Demo

Full-featured **soccer sportsbook demo** (simulated money only).  
Built with Next.js + TypeScript + Tailwind CSS.

## Features

- Live + upcoming soccer matches (Premier League, La Liga, Serie A, Champions League...)
- Moneyline (1X2) + Totals
- Bet slip + Parlay builder
- Live bet tracking
- Wallet (simulated deposit / withdraw)
- My Bets page
- Admin panel (demo)
- Dark modern sportsbook UI
- Responsive design

> **Important**: This is a **demo only**. All money is simulated. No real bets or payments.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Cloudflare Pages

### Recommended way (Git)

1. Push this project to GitHub
2. Cloudflare Dashboard → Pages → Create project → Connect to Git
3. Use these settings:

- Framework preset: **Next.js**
- Build command: `npm run build`
- Build output directory: `.next`
- Root directory: leave empty

For better Cloudflare compatibility later you can add `@cloudflare/next-on-pages`.

### Quick test (upload)

1. Run locally: `npm install && npm run build`
2. Then upload the project via Cloudflare Pages "Direct Upload" (or use Wrangler).

## Project structure

```
src/
  app/           → Pages (/, /live, /my-bets, /wallet, /admin)
  components/    → Header, MatchCard, BetSlip
  store/         → Bet slip state
  lib/           → Mock data
  types/         → TypeScript interfaces
```

Demo only – simulated money.
