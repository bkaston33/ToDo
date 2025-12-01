# TaskFlow - Task Management Dashboard

## Overview
TaskFlow is a visual, interactive task management dashboard built for students and remote workers to organize tasks with categories and progress tracking. The application helps users stay organized and motivated by clearly displaying their accomplishments.

## Current State
- Full-stack React application with Express backend
- In-memory storage for tasks (no database required)
- Dark/light mode support
- Responsive design for mobile and desktop

## Project Architecture

### Frontend (client/src/)
- **App.tsx** - Main application with routing and theme provider
- **pages/dashboard.tsx** - Main dashboard page with task management
- **components/**
  - `theme-provider.tsx` / `theme-toggle.tsx` - Dark mode support
  - `task-form.tsx` - Task creation form with validation
  - `task-card.tsx` - Individual task display with actions
  - `task-list.tsx` - List of tasks with pending/completed sections
  - `category-filter.tsx` - Category filter pills with counts
  - `stats-panel.tsx` - Progress statistics and metrics
  - `circular-progress.tsx` - Circular progress indicator
  - `edit-task-dialog.tsx` - Modal for editing tasks
  - `delete-confirm-dialog.tsx` - Confirmation dialog for deletion
  - `empty-state.tsx` - Empty state displays

### Backend (server/)
- **routes.ts** - API endpoints for CRUD operations
- **storage.ts** - In-memory storage implementation

### Shared (shared/)
- **schema.ts** - Data models, types, and validation schemas

## API Endpoints
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks` - Create new task
- `PATCH /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## Data Models

### Task
- id: string (UUID)
- title: string (required)
- description: string (optional)
- category: Work | Personal | Study | Health | Other
- priority: High | Medium | Low
- completed: boolean
- dueDate: Date (optional)
- createdAt: Date

## Development

### Running the Project
```bash
npm run dev
```
This starts both the Express server and Vite dev server on port 5000.

### Key Technologies
- React with TypeScript
- TanStack Query for data fetching
- Tailwind CSS with shadcn/ui components
- Express.js backend
- Zod for validation

## User Preferences
- Clean, modern UI following design guidelines
- Category-based task organization with distinct colors
- Real-time progress tracking
- Responsive layout for all devices
