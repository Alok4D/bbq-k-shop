# BBQ-K-Shop Monorepo

Full-stack e-commerce / shop monorepo built with **Next.js**, **Express.js**, **TypeScript**, **Prisma ORM**, and **PostgreSQL** managed via **pnpm workspaces**.

## Structure

- `apps/frontend` — Next.js (App Router, Tailwind CSS, Redux Toolkit + RTK Query, React Hook Form, Zod, shadcn/ui, Lucide React)
- `apps/backend` — Express.js (TypeScript, Prisma ORM, PostgreSQL, JWT, bcrypt, Zod, Multer, Cloudinary)
- `packages/shared-types` — Shared TypeScript interfaces and types
- `packages/shared-validation` — Shared Zod validation schemas
- `packages/shared-utils` — Shared utility helpers

## Getting Started

```bash
# Install all dependencies
pnpm install

# Start both frontend and backend in development mode
pnpm dev

# Or run individually
pnpm dev:frontend
pnpm dev:backend
```
