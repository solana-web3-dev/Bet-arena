# Racing Betting Game

## Overview

A real-time multiplayer racing betting game built with React, Express, and WebSockets. Players can bet on three competing cars in timed races, watch live race simulations, and track their winnings. The application features a high-energy racing aesthetic with immediate visual feedback, live bet feeds, and race history tracking.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React hooks and TanStack Query for server state
- **UI Components**: shadcn/ui with Radix UI primitives
- **Styling**: Tailwind CSS with custom racing-themed design system

**Design System:**
- Primary font: "Rajdhani" (Google Fonts) for racing aesthetics
- Secondary font: "Inter" for readability
- Custom color palette with HSL CSS variables supporting light/dark modes
- Consistent spacing using Tailwind's unit system (2, 4, 6, 8, 12, 16)
- Component library based on shadcn/ui "new-york" style

**Layout Strategy:**
- Desktop: 70% racing track + 30% betting sidebar
- Mobile: Stacked layout with full-width track and bottom betting panel
- Responsive design with mobile-first breakpoint at 768px

### Backend Architecture

**Technology Stack:**
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js for HTTP server
- **Real-time Communication**: WebSocket (ws library) for live updates
- **Build**: esbuild for production bundling

**Server Components:**
- HTTP server handling static assets and API routes
- WebSocket server on `/ws` path for real-time race updates
- In-memory storage implementation (MemStorage class)
- Race simulation engine with countdown and automated race progression

**Race Logic:**
- 90-second betting countdown period
- 3-second race duration with random car positioning updates
- Automatic race cycling (new race starts after completion)
- 2.8x payout multiplier for winning bets
- Real-time broadcast of race state to all connected clients

**Data Flow:**
- WebSocket messages for race updates, bet placements, and results
- Server broadcasts state changes to all connected clients
- Client reconnection handling with exponential backoff
- Race history maintained in memory

### Data Storage Solutions

**Current Implementation:**
- **In-Memory Storage**: MemStorage class for development/demo purposes
- Stores current race state, user balances, and race history
- No persistent database configured (ephemeral state)

**Schema Design (prepared for future database):**
- Drizzle ORM configured with PostgreSQL dialect
- Schema defined in `shared/schema.ts` using Zod validation
- Types: Race, Bet, RaceResult, UserBalance
- Enums: RaceStatus (BETTING, RACING, FINISHED), CarNumber (1, 2, 3)

**Migration Strategy:**
- Drizzle Kit configured for schema migrations
- Database connection via `@neondatabase/serverless` driver
- Schema-first approach with TypeScript types generated from Zod schemas

### Authentication and Authorization

**Current State:**
- No authentication implemented
- Client-side generated user IDs (temporary for demo)
- User balance tracked in memory per session

**Prepared for Future Implementation:**
- Session management scaffolding with `connect-pg-simple`
- Express session middleware ready for integration
- User identification via randomly generated IDs

### External Dependencies

**UI Component Libraries:**
- **Radix UI**: Unstyled, accessible component primitives (accordion, dialog, dropdown, popover, tabs, toast, tooltip, etc.)
- **shadcn/ui**: Pre-styled components built on Radix UI
- **Lucide React**: Icon library for consistent iconography

**Data Management:**
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state management with Zod validation
- **Zod**: Schema validation and TypeScript type inference

**Styling:**
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Variant-based component styling
- **clsx/tailwind-merge**: Conditional class name utilities

**Development Tools:**
- **Replit Plugins**: Vite plugins for error overlay, cartographer, and dev banner
- **TypeScript**: Type safety across client and server
- **tsx**: TypeScript execution for development server

**Real-time Communication:**
- **ws**: WebSocket library for bidirectional client-server communication
- Custom WebSocket message protocol for race events

**Build and Deploy:**
- **Vite**: Frontend bundling and dev server
- **esbuild**: Backend bundling for production
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

**Fonts:**
- **Google Fonts**: Rajdhani (racing aesthetic) and Inter (readability)
- Preconnected for performance optimization