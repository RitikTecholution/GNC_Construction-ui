# Construction Schedular App

A React-based construction scheduling application built with the Nx monorepo framework.

## Overview

The Construction Schedular app provides tools for managing construction project schedules, resource allocation, and progress tracking.

## Features

- **Project Scheduling**: Create and manage construction project timelines
- **Resource Management**: Allocate and track resources across projects  
- **Progress Tracking**: Monitor project milestones and completion status
- **Module Federation**: Exposed as a micro frontend for integration with host applications

## Development

### Running the Application

```bash
# Start in development mode
pnpm nx serve constructionSchedular

# Start with specific environment
pnpm run start:local
pnpm run start:dev  
pnpm run start:qa
```

### Building the Application

```bash
# Build for production
pnpm nx build constructionSchedular

# Build for specific environments
pnpm run build:dev
pnpm run build:qa
pnpm run build:prod
```

## Configuration

- **Port**: 8082 (development)
- **Module Federation**: Exposes `./ConstructionSchedular` component
- **Routing**: Uses React Router with dynamic base path detection

## Dependencies

- React 18+
- React Router DOM
- PrimeReact (UI components)
- Tailwind CSS (styling)
- React Query (data fetching)
- Zustand (state management)

## Project Structure

```
apps/constructionSchedular/
├── app/
│   ├── components/          # React components
│   ├── styles/             # SCSS/CSS files
│   ├── app.tsx            # Main app component
│   ├── bootstrap.tsx      # App bootstrap
│   ├── entry.client.tsx   # Client entry point
│   ├── remote-app.tsx     # Module federation entry
│   ├── role-Initializer.tsx # Role management
│   └── routes.tsx         # Route configuration
├── public/                # Static assets
├── project.json          # Nx project configuration
├── package.json          # Package dependencies
├── webpack.config.js     # Webpack configuration
└── README.md             # This file
```

## Integration

This app is designed to be consumed as a micro frontend through Module Federation. The exposed component can be imported by host applications.

## Environment Variables

- `APP_ENV`: Application environment (local, dev, qa, prod)
- `VITE_CS_MODE_BASE_NAME`: Base name for routing
- `VITE_CW_BACKEND_URL`: Backend API URL

## Contributing

1. Follow the existing code patterns and structure
2. Use TypeScript for type safety
3. Follow the established naming conventions
4. Ensure proper testing coverage
5. Update documentation as needed