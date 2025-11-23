# Krane - Construction AI Agent Platform

A modern Next.js dashboard application for deploying and managing AI agents in the construction space.

## Features

- 🏗️ **Construction-focused Dashboard** - Overview of agents, deployments, and site activities
- 🤖 **Agent Management** - Monitor and manage AI agents across construction sites
- 📊 **Real-time Analytics** - Track performance metrics, efficiency scores, and task completion
- 🎨 **Modern UI** - Built with ShadCN UI components and Tailwind CSS
- 📱 **Responsive Design** - Mobile-first approach with collapsible sidebar
- ♿ **Accessible** - WCAG 2.1 compliant with proper ARIA attributes

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: ShadCN UI
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the dashboard.

## Project Structure

```
├── app/                      # Next.js app directory
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Dashboard page
│   └── globals.css          # Global styles
├── components/
│   ├── dashboard/           # Dashboard-specific components
│   │   ├── app-sidebar.tsx  # Main sidebar component
│   │   ├── dashboard-layout.tsx  # Dashboard layout wrapper
│   │   ├── sidebar-nav.tsx  # Navigation items
│   │   ├── stats-cards.tsx  # Statistics cards
│   │   ├── agent-status-table.tsx  # Agent status table
│   │   └── activity-feed.tsx       # Activity feed component
│   └── ui/                  # ShadCN UI components
└── lib/
    └── utils.ts             # Utility functions
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Dashboard Sections

### Overview
- **Dashboard**: Main overview with statistics and recent activity
- **Agents**: Manage and monitor AI agents across construction sites
- **Deployments**: Track active deployments and construction sites

### Analytics
- **Performance**: View performance metrics and analytics
- **Activity**: Monitor real-time activity across all sites

### Management
- **Projects**: Manage construction projects
- **Team**: Team management and collaboration
- **Settings**: Application settings and configuration

## Development

The project follows best practices:

- Mobile-first responsive design
- Accessible components with ARIA attributes
- Type-safe with TypeScript
- Consistent code style with ESLint
- Component-based architecture

## License

MIT
