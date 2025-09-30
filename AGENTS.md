# AGENTS.md - LMS Project Guidelines

## Commands
- **Build**: `npm run build` (Next.js production build)
- **Dev**: `npm run dev` (Next.js development server)
- **Lint**: `npm run lint` (ESLint with Next.js config)
- **Type Check**: `npm run typecheck` (TypeScript compilation check)
- **Test All**: `npm test` (Jest test suite)
- **Test Single**: `npm test -- <test-file>` (e.g., `npm test -- components/Button.test.tsx`)
- **Format**: `npm run format` (Prettier code formatting)

## Code Style Guidelines

### Framework & Language
- **Frontend**: Next.js 14+ with App Router, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **State**: React Context (no external state libraries for MVP)
- **Forms**: React Hook Form + Zod validation
- **Video**: Video.js or custom React player

### Naming Conventions
- **Components**: PascalCase (e.g., `CourseCard.tsx`)
- **Files**: kebab-case for pages/routes, camelCase for components
- **Functions/Variables**: camelCase
- **Types/Interfaces**: PascalCase with 'I' prefix for interfaces
- **Constants**: SCREAMING_SNAKE_CASE

### Imports & Structure
- Group imports: React, external libs, internal components, types, utils
- Use absolute imports with `@/` alias for internal modules
- Export default for components, named exports for utilities

### Error Handling
- Use try/catch for async operations
- Return error objects instead of throwing in API routes
- Display user-friendly error messages in UI components

### TypeScript
- Strict mode enabled
- Use interfaces for object shapes, types for unions
- Avoid `any` type; use proper typing or `unknown`

### Testing
- Unit tests for utilities and hooks
- Integration tests for API routes
- Component tests with React Testing Library
- Mock external dependencies (Stripe, auth, etc.)

### Database
- PostgreSQL with Prisma ORM (expected)
- Use transactions for multi-table operations
- Implement proper indexing for performance