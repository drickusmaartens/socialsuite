
# SocialSuite - Scope of Work v1

## Overview
SocialSuite is a unified social media management platform that aggregates messages, comments, and reviews from multiple social platforms into a single inbox interface.

## Architecture
- **Framework**: Next.js 14 with TypeScript
- **Database**: Prisma with SQLite (development)
- **Authentication**: NextAuth.js
- **Styling**: Tailwind CSS
- **Architecture Pattern**: Modular monolith with adapter-based external integrations

## Phase Plan

### Phase 1: MVP (Facebook Integration)
- Core platform infrastructure
- Facebook adapter implementation
- Basic unified inbox
- Admin dashboard skeleton
- User authentication

### Phase 2: Google Drive Integration (USP)
- Google Drive adapter for media storage
- Advanced media management
- Metadata-first storage strategy
- Client-owned storage solution

## Directory Structure

### Admin Routes (/app/admin)
- **Connected Apps**: OAuth provider management, webhook configuration
- **Clients**: Client account management with Active/Inactive toggles
- **Audit Logs**: System activity tracking
- **Settings**: Feature flags and system configuration

### Client Routes (/app/client)  
- **Dashboard**: Overview and analytics placeholders
- **Inbox**: Unified message interface with platform filtering
- **Settings**: User preferences and account settings

### Repository Structure
```
/adapters
  /facebook (Phase 1 - MVP)
  /google-drive (Phase 2 - USP)
/core
  /auth (authentication logic)
  /scheduler (background jobs)
/db
  /prisma (schema and migrations)
  /scripts (seed scripts)
/docs
  /SCOPE.md (this file)
```

### Unified Inbox Mapping
1. **Platform Tabs**: Facebook, Instagram, Google Reviews, TikTok
2. **Filter Controls**: Unread/All toggle, search, date filters  
3. **Message Components**:
   - 3a. **Header**: Platform icon, sender name, timestamp
   - 3b. **Body**: Message content with media thumbnails
   - 3c. **Reply Area**: Text input with platform-appropriate formatting
   - 3d. **Footer**: Character counter, send button, attachment options

### Media Storage Strategy
- **Principle**: Metadata-first approach
- **Storage Location**: Client's Google Drive (Phase 2)  
- **SocialSuite Storage**: Metadata, thumbnails, and provider IDs only
- **Benefits**: Client data ownership, unlimited storage, cost efficiency

## Technical Specifications

### Database Schema (Prisma)
- Users (admin/client roles)
- Clients (business accounts)
- Providers (social platform connections)
- Messages (unified message storage)
- MediaAssets (metadata only)

### Environment Variables
- `DATABASE_URL`: SQLite connection string
- `NEXTAUTH_URL`: Application base URL
- `NEXTAUTH_SECRET`: NextAuth encryption key
- `ALLOW_SEED`: Seed script toggle (default: false)

### Security & Seeding
- Seed script disabled by default
- Admin user: `ssladmin@digitalzoo.com / admin123`
- Only enabled when `ALLOW_SEED=true`

## Deployment Strategy
- Development: SQLite local database
- Production: PostgreSQL (future)
- CI/CD: GitHub Actions for build/lint/test
- Branch Strategy: develop → main with PR review

---
*This document serves as the foundational scope for SocialSuite development and should be updated as requirements evolve.*
