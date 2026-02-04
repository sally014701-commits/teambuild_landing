# TeamMatch (팀매치)

## Overview

TeamMatch is a Korean-language landing page and lead capture application designed to help users form successful teams based on roles and interests rather than random matching. The application collects lead information (name and email) from interested users and sends notification emails to administrators when new leads sign up.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **State Management**: TanStack React Query for server state
- **Form Handling**: React Hook Form with Zod validation
- **Animations**: Framer Motion for page animations
- **Build Tool**: Vite with custom plugins for Replit integration

The frontend follows a simple single-page application pattern with a landing page and 404 handler. Components are organized under `client/src/components/ui/` using the shadcn/ui pattern with Radix UI primitives.

### Backend Architecture
- **Framework**: Express.js 5 with TypeScript
- **Runtime**: Node.js with tsx for TypeScript execution
- **API Pattern**: REST endpoints under `/api` prefix
- **Development**: Vite dev server integration with HMR support

The server handles lead form submissions and integrates with email services for notifications. Routes are registered in `server/routes.ts` with validation using Zod schemas.

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts` (shared between frontend and backend)
- **Migrations**: Drizzle Kit with `drizzle-kit push` for schema sync

Current schema includes:
- `leads` table: Captures name, email, and creation timestamp
- `users` table: Basic user authentication (username, password)

### Shared Code
The `shared/` directory contains schema definitions and Zod validation schemas that are used by both frontend and backend, ensuring type safety across the stack.

## External Dependencies

### Email Service
- **Resend**: Email delivery service for sending lead notification emails
- **Integration**: Configured via Replit Connectors with API key and from_email settings
- **Usage**: Sends admin notifications when new leads submit the form

### Database
- **PostgreSQL**: Connected via `DATABASE_URL` environment variable
- **Connection**: Uses `pg` Pool with Drizzle ORM wrapper

### Third-Party UI Libraries
- **Radix UI**: Headless UI primitives for accessible components
- **Embla Carousel**: Carousel functionality
- **cmdk**: Command palette component
- **Vaul**: Drawer component

### Fonts
- Google Fonts: DM Sans, Inter, Noto Sans KR (Korean support)