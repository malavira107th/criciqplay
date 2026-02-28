# CRIC IQ PLAY

A skill-based football strategy and team-building platform. Users create virtual teams from real match data and compete on performance-based leaderboards.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Neon PostgreSQL + Prisma ORM
- **Auth**: Custom bcrypt + JWT (HTTP-only cookies)
- **Deployment**: Vercel

## Features

- Custom email/password authentication with bcrypt hashing
- Football team builder (select 11 players per match)
- Real-time scoring: goals, assists, clean sheets, saves, cards
- Global leaderboard with rank tracking
- User dashboard with stats and team history
- Match listing with player rosters
- All content pages: About, How It Works, Contact, Terms, Privacy

## Getting Started

### 1. Clone and install

```bash
git clone <your-repo>
cd criciqplay-next
pnpm install
```

### 2. Set up environment variables

Create a `.env.local` file with:

```
DATABASE_URL="postgresql://..."
JWT_SECRET="your-secret-key"
```

### 3. Set up the database

```bash
npx prisma generate
npx prisma db push
```

### 4. Seed demo data

```bash
curl -X POST http://localhost:3000/api/seed
```

### 5. Run development server

```bash
pnpm dev
```

## Deployment to Vercel

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `DATABASE_URL` — Neon PostgreSQL connection string
   - `JWT_SECRET` — Random 32+ character secret
4. Deploy

## Project Structure

```
src/
  app/
    api/          # API routes (auth, matches, teams, leaderboard, seed)
    (pages)/      # All page components
    layout.tsx    # Root layout
    globals.css   # Global styles
  components/
    Navbar.tsx    # Navigation
    Footer.tsx    # Footer
    ClientLayout.tsx  # Client-side layout wrapper
  lib/
    auth.ts       # Custom auth (bcrypt, JWT, session)
    prisma.ts     # Prisma client singleton
    scoring.ts    # Football scoring engine
    session.ts    # Edge-compatible session (middleware)
  middleware.ts   # Route protection
prisma/
  schema.prisma   # Database schema
scripts/
  build.mjs       # Custom build script
```

## Scoring System

| Action | Points |
|--------|--------|
| Goal (FW) | 10 |
| Goal (MF) | 8 |
| Goal (DF/GK) | 6 |
| Assist | 3 |
| Clean Sheet (GK/DF) | 6 |
| Clean Sheet (MF) | 3 |
| Save (per 3) | 1 |
| Yellow Card | -1 |
| Red Card | -3 |
| Minutes Played (90+) | 2 |
| Minutes Played (45+) | 1 |
