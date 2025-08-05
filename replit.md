# AI Training Platform

## Overview

This is a comprehensive AI Training Platform designed to manage, train, and ensure compliance of AI agents. The platform provides a centralized dashboard for monitoring AI agent training progress, managing training modules, running simulations, and maintaining compliance standards. It's built as a full-stack web application with a modern React frontend and Express backend, leveraging PostgreSQL for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client application uses a modern React stack with TypeScript, featuring:
- **React Router**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and caching
- **UI Framework**: Shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite for fast development and optimized production builds

The frontend follows a component-based architecture with clear separation between pages, reusable UI components, and business logic. The application uses a dashboard-centric design with navigation through a sidebar layout.

### Backend Architecture
The server is built with Express.js and TypeScript, implementing:
- **RESTful API**: Standard REST endpoints for CRUD operations
- **Modular Routing**: Centralized route registration with organized endpoint structure
- **Data Layer**: Abstract storage interface pattern for flexible data access
- **Middleware**: Request logging, JSON parsing, and error handling

The backend uses a layered architecture separating API routes, business logic, and data access concerns.

### Database Design
The application uses PostgreSQL with Drizzle ORM for type-safe database operations:
- **AI Agents**: Core entity tracking agent status, training progress, and compliance
- **Training Modules**: Content management for training materials with categorization
- **Training Progress**: Junction table tracking agent progress through specific modules
- **Simulations**: Scenario-based testing environments for agent validation
- **Simulation Results**: Performance tracking and scoring for simulation runs
- **Certifications**: Achievement tracking for completed training milestones
- **Activities**: Audit trail for system events and user actions

### Key Design Patterns
- **Repository Pattern**: Abstract storage interface allows for easy testing and data source switching
- **Component Composition**: UI components built with composition over inheritance
- **Type Safety**: End-to-end TypeScript with shared schema definitions
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints

## External Dependencies

### Database Services
- **Neon Database**: PostgreSQL hosting with serverless scaling
- **Drizzle ORM**: Type-safe database toolkit for PostgreSQL operations
- **Database Migrations**: Drizzle Kit for schema management and migrations

### UI Libraries
- **Radix UI**: Headless, accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Lucide React**: Icon library with consistent SVG icons
- **Embla Carousel**: Touch-friendly carousel component

### Development Tools
- **Vite**: Modern build tool with hot module replacement
- **TanStack Query**: Powerful data synchronization for server state
- **React Hook Form**: Performant forms with minimal re-renders
- **Zod**: Schema validation library for type-safe data parsing

### Runtime Dependencies
- **Express.js**: Web application framework for Node.js
- **React**: Component-based UI library
- **TypeScript**: Static type checking for enhanced developer experience
- **Date-fns**: Date utility library for formatting and manipulation

The platform is designed to be cloud-ready with environment-based configuration and can easily integrate with additional external services for authentication, monitoring, and analytics as requirements evolve.