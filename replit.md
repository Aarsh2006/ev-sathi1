# EV-Sathi - India's Integrated EV Care Network

## Overview

EV-Sathi is a comprehensive platform connecting electric vehicle owners with verified workshops, skilled technicians, parts suppliers, and emergency services across India. The application addresses key pain points in the EV service ecosystem: fragmented service networks, lack of parts availability transparency, overbooked workshops, and unreliable emergency support.

The platform serves three main user types:
- **Customers**: EV owners seeking service, parts, or emergency assistance
- **Workshops**: Service centers managing bookings, capacity, and parts inventory
- **Technicians**: Skilled professionals offering specialized EV repair services

Core features include real-time workshop slot availability, parts inventory visibility, technician ratings and certifications, multi-step booking workflows, and 24/7 emergency request handling.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack**:
- React 18 with TypeScript for type-safe component development
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and caching
- Tailwind CSS with shadcn/ui component library for consistent design system

**Design System**:
- Follows Material Design principles adapted for Indian market familiarity
- Mobile-first responsive approach (India's smartphone-dominant market)
- Custom theme with CSS variables supporting light/dark modes
- Typography: Inter (primary) and Poppins (secondary) fonts via Google Fonts
- Component variants using class-variance-authority for consistent styling

**State Management**:
- Server state: TanStack Query with aggressive caching (staleTime: Infinity)
- Local UI state: React hooks (useState, useContext)
- Theme state: Context API with localStorage persistence
- Form state: React Hook Form with Zod validation

**Key Architectural Decisions**:
- **Problem**: Complex multi-step booking flow with form validation
- **Solution**: React Hook Form + Zod schemas for declarative validation, step-based state management
- **Rationale**: Reduces boilerplate, provides type-safe validation, excellent DX

- **Problem**: Consistent UI components across large application
- **Solution**: shadcn/ui component library with Radix UI primitives
- **Rationale**: Accessible components, customizable via Tailwind, copy-paste architecture allows full control

### Backend Architecture

**Technology Stack**:
- Express.js for HTTP server and API routing
- Node.js with TypeScript (ESM modules)
- Drizzle ORM for database queries and schema management
- PostgreSQL for relational data storage

**API Design**:
- RESTful endpoints organized by resource type (/api/workshops, /api/technicians, /api/bookings, etc.)
- Request validation using Zod schemas from shared directory
- JSON request/response format
- Error handling with appropriate HTTP status codes

**Data Layer**:
- Storage abstraction interface (IStorage) defining CRUD operations
- Supports both in-memory and database-backed implementations
- Drizzle ORM provides type-safe query building and migrations

**Key Architectural Decisions**:
- **Problem**: Shared type definitions between frontend and backend
- **Solution**: Monorepo structure with `/shared` directory containing Zod schemas and TypeScript types
- **Rationale**: Single source of truth, compile-time type safety across full stack, reduced duplication

- **Problem**: Database schema management and type safety
- **Solution**: Drizzle ORM with schema-first approach, type inference from schema definitions
- **Rationale**: Excellent TypeScript integration, SQL-like API, automatic migration generation

### Build and Deployment

**Development**:
- Vite for fast HMR and optimized development builds
- tsx for TypeScript execution in development
- Concurrent frontend (Vite) and backend (Express) servers

**Production**:
- esbuild bundles server code into single optimized file
- Vite builds optimized client bundle with code splitting
- Static file serving via Express
- Environment-based configuration (NODE_ENV)

**Key Architectural Decisions**:
- **Problem**: Cold start times in serverless/container environments
- **Solution**: Bundle server dependencies (allowlist in build script) to reduce file I/O
- **Rationale**: Fewer openat(2) syscalls improves startup performance

## External Dependencies

### UI Component Libraries
- **Radix UI**: Headless accessible component primitives (dialogs, dropdowns, popovers, etc.)
- **shadcn/ui**: Pre-styled components built on Radix UI with Tailwind CSS
- **Lucide React**: Icon library for consistent iconography

### Data Management
- **Drizzle ORM**: PostgreSQL ORM with TypeScript-first design
- **drizzle-zod**: Automatic Zod schema generation from Drizzle tables
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### Form Handling
- **React Hook Form**: Performant form state management
- **@hookform/resolvers**: Zod resolver for validation integration
- **Zod**: Schema validation library used across frontend and backend

### Development Tools
- **Vite**: Build tool and dev server
- **esbuild**: JavaScript bundler for production builds
- **TypeScript**: Type system and compiler
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing with autoprefixer

### Date Handling
- **date-fns**: Modern date utility library for booking schedules and timestamps

### Utilities
- **clsx & tailwind-merge**: Conditional CSS class merging
- **class-variance-authority**: Component variant management
- **nanoid**: Unique ID generation

### Expected Future Integrations
The codebase includes placeholder types and structures suggesting planned integrations for:
- **Authentication**: Passport.js, JWT, session management
- **Payments**: Stripe for service payments
- **Email**: Nodemailer for notifications
- **File uploads**: Multer for image handling
- **AI**: OpenAI/Google Generative AI for potential smart features
- **Real-time**: WebSocket support for live updates
- **Data export**: XLSX for reports

### Database
- **PostgreSQL**: Primary relational database (configured via DATABASE_URL environment variable)
- **Schema Structure**: Users, workshops, technicians, bookings, emergency requests, parts, reviews, slots, and service pricing tables