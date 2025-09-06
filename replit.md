# KnowledgeBase

## Overview

KnowledgeBase is a modern knowledge management application that takes inspiration from Spotify's interface design to help users organize and discover their personal knowledge. The application features a hierarchical content structure (Topics → Subtopics → Notes) with AI-powered categorization, search capabilities, and content moderation. It implements a freemium model with subscription tiers and integrates multiple third-party services for enhanced functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built using **React 18** with **TypeScript** and **Vite** as the build tool. The application uses **Wouter** for client-side routing instead of React Router, providing a lightweight navigation solution. State management is handled through **TanStack Query (React Query)** for server state management and caching. The UI is built with **shadcn/ui** components library on top of **Radix UI** primitives, styled with **Tailwind CSS** using a dark theme color scheme inspired by Spotify.

The component architecture follows a modular approach with:
- Layout components (Sidebar, TopBar) for consistent navigation
- UI components library for reusable interface elements
- Feature-specific components for complex functionality like the rich text editor
- Custom hooks for authentication and data fetching

### Backend Architecture
The backend uses **Express.js** with **TypeScript** in an ESM configuration. The architecture follows a layered approach:
- **Route handlers** in `routes.ts` for API endpoint definitions
- **Storage layer** abstraction for database operations
- **Service layer** for external integrations (OpenAI, Stripe)
- **Middleware** for authentication and request logging

The server implements **Replit Auth** using OpenID Connect for user authentication with session management. API routes are RESTful and include proper error handling and validation.

### Database Design
The application uses **PostgreSQL** as the primary database with **Drizzle ORM** for type-safe database operations. The schema includes:
- User management with subscription tracking
- Hierarchical content structure (topics, subtopics, notes)
- Session storage for authentication
- AI search history and usage tracking

The database design supports the freemium model with usage counters and subscription status tracking per user.

### Content Management
The application implements a rich text editing experience using **TipTap** editor with extensions for links, placeholders, and typography. Content is stored as HTML and supports collaborative features through the editor's built-in capabilities.

### Authentication & Authorization
Authentication is handled through **Replit Auth** integration, supporting OAuth2/OpenID Connect flow. The system includes:
- Session-based authentication with PostgreSQL session storage
- User profile management with avatar support  
- Route protection middleware for authenticated endpoints
- Automatic session renewal and logout handling

### AI Integration Strategy
The application integrates **OpenAI's GPT models** for multiple AI-powered features:
- **Content categorization**: Automatically suggests categories for new content
- **Content moderation**: Flags inappropriate content before storage
- **AI search**: Semantic search across user's knowledge base
- **Topic image generation**: Creates visual representations for topics
- **Smart suggestions**: Provides content recommendations

Token usage is estimated and tracked for cost management and user limits.

### Payment Processing
**Stripe** integration handles the freemium subscription model:
- Secure payment processing with Stripe Elements
- Subscription lifecycle management
- Usage-based billing and limits enforcement
- Customer portal integration for subscription management

### Deployment Architecture
The application is configured for **Replit** deployment with:
- Vite development server integration in development
- Static file serving in production
- Database connection pooling with Neon serverless PostgreSQL
- Environment-based configuration management

### Performance Optimizations
- **Query caching** through TanStack Query with infinite stale time
- **Code splitting** at the route level
- **Bundle optimization** with Vite's tree-shaking
- **Database connection pooling** for efficient resource usage
- **Memoization** for expensive operations like OpenAI API discovery

## External Dependencies

### Core Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Replit**: Platform for development, hosting, and authentication services

### AI and Machine Learning
- **OpenAI API**: GPT models for content categorization, moderation, search, and image generation
- Token estimation and usage tracking for cost optimization

### Payment Processing
- **Stripe**: Complete payment infrastructure including subscriptions, customer management, and billing
- Stripe Elements for secure payment form integration

### Authentication
- **Replit Auth**: OAuth2/OpenID Connect authentication provider
- Session management with PostgreSQL storage backend

### Development and Monitoring
- **Replit Dev Tools**: Development environment integration and runtime error handling
- **Google Fonts**: Typography resources for consistent font loading

### UI and Styling
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first styling framework
- **shadcn/ui**: Pre-built component library with consistent design system

The application architecture prioritizes type safety, developer experience, and scalability while maintaining a clear separation of concerns between frontend, backend, and external service integrations.