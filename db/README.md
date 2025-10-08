
# Database Layer

## Overview
SocialSuite uses Prisma ORM with SQLite for local development and PostgreSQL for production.

## Structure
- `prisma/schema.prisma`: Database schema definition
- `scripts/seed.ts`: Database seeding script (disabled by default)

## Development Setup
1. Install dependencies: `yarn install`
2. Generate Prisma client: `yarn prisma generate`  
3. Run migrations: `yarn prisma db push`
4. Optional seeding: Set `ALLOW_SEED=true` and run `yarn prisma db seed`

## Environment Variables
- `DATABASE_URL`: Connection string (file:./prisma/dev.db for SQLite)
- `ALLOW_SEED`: Enable/disable seeding (default: false)

## Schema Overview
- **User**: Admin and client users
- **Client**: Business accounts
- **Provider**: Social platform connections
- **Message**: Unified message storage
- **MediaAsset**: File metadata (media stored in Google Drive)

## Security Notes
- Seed script is disabled by default
- Admin user creation requires explicit opt-in
- Production credentials never committed to repository
