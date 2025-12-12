# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Gymsabai** (ジムサバイ) is a gym finder web application for travelers in Thailand. It helps users discover gyms available for visitor use in Thai cities like Bangkok and Chiang Mai. The UI is primarily in Japanese with multilingual database support (English, Japanese, Thai).

## Tech Stack

- **Framework**: Next.js 14 (App Router) with React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom Thai color theme
- **Database**: MariaDB 11
- **Database Client**: mysql2 with promises
- **Deployment**: Docker Compose (Next.js + MariaDB + phpMyAdmin)

## Development Commands

```bash
# Start all services (recommended for development)
docker-compose up

# Start in background
docker-compose up -d

# Rebuild containers after dependency changes
docker-compose up --build

# View logs
docker-compose logs -f nextjs
docker-compose logs -f mariadb

# Stop services
docker-compose down

# Frontend-only commands (inside container or locally)
cd frontend
npm run dev      # Development server
npm run build    # Production build
npm run lint     # Run ESLint
```

**Service URLs:**
- Next.js App: http://localhost:3000
- MariaDB: localhost:3306
- phpMyAdmin: http://localhost:8080

## Architecture

### Frontend/Backend Structure

This is a **monolithic full-stack application** where Next.js serves both frontend and backend:

- **Server Components** (default): Data fetching happens on server, direct database access
- **Client Components**: Interactive features (search/filter) marked with `'use client'`
- **API Routes**: RESTful endpoints at `/api/gyms` (optional, server components can bypass this)

### Key Architectural Patterns

1. **Server-First Data Fetching**: Page components directly query the database via `/lib/db.ts`
2. **Progressive Enhancement**: Works without JavaScript, enhanced with client-side filtering
3. **File-Based Routing**: Next.js App Router convention
   - `/` → `app/page.tsx` (home/gym list)
   - `/gyms/[id]` → `app/gyms/[id]/page.tsx` (gym details)
   - `/api/gyms` → `app/api/gyms/route.ts` (REST API)

### Database Connection Pattern

**Location**: `frontend/lib/db.ts`

**Important**: Connections are created per-request (no connection pooling). Always use try-finally blocks:

```typescript
const conn = await createConnection();
try {
  const [rows] = await conn.execute(query);
  return rows;
} finally {
  await conn.end(); // Critical: prevents connection leaks
}
```

**Connection Details**:
- Host: `mariadb` (Docker service name)
- Database: `gymsabai`
- User: `gymsabai_user`
- Password: Defined in `.env`

### Database Schema

**Tables:**

1. **gyms** - Main gym information
   - Multilingual fields: `name_en`, `name_ja`, `name_th`, `address_en`, `address_th`, `description_en`, `description_ja`
   - Location: `city`, `area`, `latitude`, `longitude`
   - Pricing: `visitor_allowed`, `visitor_price_thb`
   - Contact: `website_url`, `phone`
   - JSON field: `opening_hours` (stores weekly schedule)
   - Indexes: `idx_area`, `idx_visitor_allowed`, `idx_city`

2. **gym_facilities** - Equipment and amenities
   - Foreign key: `gym_id` → `gyms(id)` with CASCADE delete
   - ENUM `facility_type`: free_weights, machines, cardio, shower, locker, parking, wifi

**Migrations**: Manual SQL files in `/db/` directory, executed via Docker entrypoint

### Type Safety

Always define types matching database schema:

```typescript
type Gym = {
  id: number;
  name_en: string;
  name_ja: string | null;
  name_th: string | null;
  city: string;
  area: string;
  // ... etc
};
```

Use type assertions when querying: `const gym = await getGymById(id) as Gym;`

## Custom Tailwind Configuration

**Thai Color Theme** (defined in `tailwind.config.ts`):
- `thai-red`: #DA291C (Thai flag red)
- `thai-blue`: #2D2A4A (Thai flag blue)
- `thai-white`: #FFFFFF

Use these colors consistently: `bg-thai-blue`, `text-thai-red`, `border-thai-blue/20`

## Docker Configuration

**Hot Reload in Docker**: The Next.js config includes webpack polling for file watching to work in Docker volumes:

```javascript
// next.config.js
webpack: (config, { dev }) => {
  if (dev) {
    config.watchOptions = {
      poll: 1000,            // Check for changes every 1s
      aggregateTimeout: 300, // Delay rebuild by 300ms
    }
  }
  return config
}
```

This is essential for development on Windows/Mac where file system events don't propagate to Docker volumes.

## Code Organization

```
frontend/
├── app/
│   ├── api/gyms/route.ts         # REST API endpoint
│   ├── components/GymList.tsx     # Client component (search/filter)
│   ├── gyms/[id]/page.tsx        # Gym detail page (server)
│   ├── page.tsx                   # Home page (server)
│   ├── layout.tsx                 # Root layout
│   └── globals.css                # Global styles + Tailwind
├── lib/
│   └── db.ts                      # Database utilities
└── [config files]
```

**Important Conventions**:
- Server components by default (can directly access database)
- Add `'use client'` directive for interactive components
- Use `/lib/` for shared utilities
- Place reusable components in `/app/components/`

## Data Flow

```
User Request → Next.js App Router → Server Component → /lib/db.ts
→ mysql2 → MariaDB → Results → Type Cast → Client Component → UI
```

For client-side filtering: Server fetches all data → passes to client component → client filters in-browser

## Common Patterns

### Adding a New Page with Database Query

1. Create server component in `app/[route]/page.tsx`
2. Import database helper: `import { createConnection } from '@/lib/db';`
3. Define TypeScript types matching your query results
4. Fetch data in async component function
5. Pass data to client component if interactivity needed

### Adding a New Database Query

1. Add function to `frontend/lib/db.ts`
2. Use connection pattern with try-finally
3. Return properly typed results
4. Export function for use in server components

### Working with Multilingual Content

Display priority: Japanese (`_ja`) → English (`_en`) → Thai (`_th`)

Example: `{gym.name_ja || gym.name_en}` (show Japanese if available, fallback to English)

## Environment Variables

Located in `.env` at project root:
- `MYSQL_ROOT_PASSWORD`
- `MYSQL_DATABASE`
- `MYSQL_USER`
- `MYSQL_PASSWORD`
- `DATABASE_URL` (used by lib/db.ts)

**Note**: Never commit `.env` to version control.

## Known Limitations

1. **No Testing Framework**: Tests need to be added (Jest/Vitest + React Testing Library recommended)
2. **No Connection Pooling**: Database connections are created per-request
3. **Manual Migrations**: No automated migration tool (Prisma/Drizzle could improve this)
4. **No Authentication**: All gym data is publicly accessible

## Google Maps Integration

When linking to Google Maps, use the search API for better UX:

```typescript
// Good: Shows gym info with reviews, photos
https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name + address)}

// Avoid: Only shows pin at coordinates
https://www.google.com/maps?q=${latitude},${longitude}
```
