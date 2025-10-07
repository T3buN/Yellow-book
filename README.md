# Yellow Book Mongolia - Business Directory

A modern business directory application built with Next.js, Prisma, and Ant Design, following Yelp-like design patterns.

## Architecture & Design Choices

### Frontend Architecture
- **Next.js 15** with App Router for modern React development
- **Ant Design** for consistent UI components and styling
- **TypeScript** for type safety and better developer experience
- **Tailwind CSS** for custom styling and responsive design

### Backend Architecture
- **Next.js API Routes** for serverless backend functionality
- **Prisma ORM** with SQLite for database management
- **Zod** for runtime type validation and schema definition

### Shared Contract
- **libs/contract** contains shared TypeScript types and Zod schemas
- Ensures type consistency between frontend and backend
- Enables better code reuse and maintainability

## Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repo-url>
cd yellow-book-app
```

2. Install dependencies
```bash
npm install
```

3. Set up the database
```bash
npx prisma generate
npx prisma db push
npm run db:seed
```

4. Start the development server
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema changes to database
- `npm run db:seed` - Seed database with sample data

## API Endpoints

### GET /api/yellow-books
Fetch business listings with optional search and filtering

Query Parameters:
- `search` - Search by name, category, or description
- `category` - Filter by business category

### POST /api/yellow-books
Create a new business listing

## Database Schema

```prisma
model YellowBookEntry {
  id          String   @id @default(cuid())
  name        String
  category    String
  rating      Float    @default(0)
  reviewCount Int      @default(0)
  priceRange  String
  address     String
  phone       String
  image       String?
  tags        String   // JSON array
  distance    String?
  description String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

## Features

- [x] Business listing display with cards
- [x] Search functionality
- [x] Rating and review system
- [x] Category filtering
- [x] Responsive design
- [x] Type-safe API integration
- [x] Database seeding with sample data
- [x] ESLint + Prettier configuration

## Technology Stack

- **Frontend**: Next.js, React, TypeScript, Ant Design, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: SQLite (development), easily configurable for PostgreSQL/MySQL
- **Validation**: Zod schemas
- **Linting**: ESLint + Prettier
- **Monorepo**: Nx-ready structure

## Development Guidelines

1. **Type Safety**: All API responses and database operations are type-safe using shared Zod schemas
2. **Component Structure**: Reusable components in `/src/components`
3. **API Design**: RESTful endpoints with proper error handling
4. **Database**: Prisma migrations for schema changes
5. **Code Quality**: ESLint + Prettier for consistent code formatting
