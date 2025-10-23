# Ad Wizard Pro

## Overview

Ad Wizard Pro is an AI-powered product advertisement creation platform that enables users to transform product photos into professional advertisements. The application analyzes product images using GPT-4 Vision to suggest models, poses, and scenes, then provides smart compositing tools and multi-platform export capabilities for Instagram, Facebook, and other social media platforms.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React with TypeScript**: Component-based UI using React 18 with strict TypeScript for type safety
- **Vite**: Fast build tool and development server with HMR (Hot Module Replacement)
- **Routing**: wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management with optimistic updates and caching

**UI Component System**
- **shadcn/ui**: Radix UI primitives styled with Tailwind CSS following the "new-york" style preset
- **Design System**: Custom semantic color tokens and typography scale defined in tailwind.config.ts and index.css
- **Inter Font Family**: Typography using Google Fonts with weights 400-700
- **Responsive Design**: Mobile-first approach with breakpoint at 768px

**Key Frontend Features**
- Real-time canvas workspace with zoom controls and layer management
- Drag-and-drop image upload with file validation (10MB limit, jpeg/jpg/png/webp only)
- AI suggestion cards for models, poses, and scenes with selection state
- Multi-platform export presets (Instagram Post/Story, Facebook Feed/Story)
- Project dashboard with search and filtering capabilities

### Backend Architecture

**Server Framework**
- **Express.js**: RESTful API server running on Node.js with ESM modules
- **Runtime**: tsx for TypeScript execution in development, esbuild for production bundling
- **Middleware**: JSON body parsing with raw body preservation for webhook verification

**API Design**
- RESTful endpoints following `/api/[resource]` pattern
- Project CRUD operations: GET/POST/PATCH/DELETE on `/api/projects`
- Image upload via multer with validation (file type, size limits)
- AI analysis endpoint triggering GPT-4 Vision for product categorization
- Export endpoint for platform-specific rendering

**File Upload Strategy**
- Local filesystem storage in `uploads/` directory during development
- Multer middleware with constraints: 10MB max, images only
- File extension and MIME type validation
- Designed to be swapped for cloud storage (S3/Supabase Storage) in production

### Data Storage Solutions

**Database**
- **PostgreSQL**: Primary relational database via Neon serverless driver
- **Drizzle ORM**: Type-safe schema definition and query builder
- **Schema Location**: `shared/schema.ts` for isomorphic types

**Database Schema**
- **users**: Authentication (id, username, password)
- **projects**: Core entity (id, title, productImageUrl, status, platforms, metadata JSONB, timestamps)
- **suggestions**: AI-generated recommendations (id, projectId, type, title, subtitle, confidence, badges, imageUrl, metadata JSONB)

**In-Memory Fallback**
- MemStorage class provides Map-based storage for development/testing
- Implements same IStorage interface as database layer for drop-in replacement

**Data Modeling Approach**
- Shared Zod schemas for validation between client and server
- Automatic timestamp management (createdAt, updatedAt)
- JSONB fields for flexible metadata storage (ad concepts, analysis results)
- UUID primary keys via PostgreSQL's gen_random_uuid()

### Authentication & Authorization

**Current State**
- User schema exists with username/password fields
- No active session management or authentication middleware implemented
- Designed for future implementation with JWT or session-based auth

**Planned Approach**
- Session storage via connect-pg-simple (already in dependencies)
- Password hashing before storage
- Protected API routes with middleware checking user session

### External Dependencies

**AI Services**
- **OpenAI GPT-4 Vision (gpt-4o)**: Product image analysis generating category, description, model/pose/scene suggestions, target audience, and ad concepts
- **Response Format**: JSON mode for structured AI output
- **API Key**: Required via OPENAI_API_KEY environment variable

**Payment Processing**
- **Stripe**: Integrated via @stripe/stripe-js and @stripe/react-stripe-js
- Prepared for subscription/payment features (not yet implemented)

**Asset Integrations** (Planned)
- Freepik API: Stock photos and creative assets
- Placeit: Mockup templates
- Nanobanana: Model database (referenced in deployment docs)
- Background removal service (remove.bg or custom model)

**Development Tools**
- Replit-specific plugins: vite-plugin-runtime-error-modal, vite-plugin-cartographer, vite-plugin-dev-banner
- Auto-deployment configuration for Replit cloud environment

**Database Provider**
- Neon Serverless PostgreSQL: Specified in drizzle.config.ts and dependencies
- Connection via DATABASE_URL environment variable

**Environment Variables Required**
- DATABASE_URL: PostgreSQL connection string
- OPENAI_API_KEY: OpenAI API authentication
- STRIPE_SECRET_KEY: Payment processing (future)

### Deployment Architecture

**Build Process**
- Client: Vite builds to `dist/public` with optimized assets
- Server: esbuild bundles to `dist/index.js` as ESM with external packages
- npm scripts: `dev` for development, `build` for production, `start` for serving

**Production Requirements**
- Node.js runtime with ESM support
- PostgreSQL database provisioned and accessible
- Environment variables configured via Replit Secrets or similar
- Port auto-assigned by cloud provider (Replit handles this automatically)

**Static Asset Strategy**
- Client assets served via Vite dev server in development
- Production: Express serves static files from `dist/public`
- Uploaded files stored in `uploads/` (should migrate to cloud storage)
- Attached assets in `attached_assets/` for reference images