
# Core Services

This directory contains the core business logic and shared services for SocialSuite.

## Modules

### Authentication (`/auth`)
- NextAuth.js configuration
- Role-based access control
- Session management
- Custom authentication providers

### Scheduler (`/scheduler`)  
- Background job processing
- Cron-based tasks
- Message synchronization
- Token refresh automation

### Utilities
- Common helper functions
- Type definitions
- Constants and configuration
- Error handling utilities

## Architecture Pattern
The core services follow a modular monolith approach, providing shared functionality across the application while maintaining clear boundaries between concerns.
