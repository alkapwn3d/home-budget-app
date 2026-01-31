# Bellbooks - Budget Tracking App

**Status:** Phase 3 Complete - Core functionality working

A mobile-first budget tracking web application built for a 63-year-old user. Named in tribute to an accountant stepfather.

## Current Features

### ✅ Complete
- **Authentication:** Register/login with username or email
- **Categories:** Hierarchical categories with subcategories, color-coded, collapsible
- **Expenses:** Track with amount, date, category, recurrence periods, optional description
- **Income:** Track income with source and date
- **Budgets:** Set monthly budgets per category
- **Overview:** Visual spending summary with progress bars, month navigation
- **Budget Management:** Set and view budgets

### 🎨 UI/UX
- Mobile-first design with bottom navigation
- Desktop responsive with top navigation
- Collapsible category selector (expands to show all, collapses to selected)
- Custom scrollbars
- Color palette picker (12 predefined colors)
- Hover-only buttons on desktop
- Large tap targets for accessibility
- Dark theme with teal accent (#00d9a3)

### 📱 Navigation
- **Overview** - Spending summary with budget vs actual, navigate through months
- **Budget** - Set monthly budgets per category
- **Expenses** - Track and manage expenses
- **Categories** - Manage categories and subcategories

## Tech Stack

- **Runtime:** Bun
- **Frontend:** React + TypeScript + Vite + TailwindCSS v3
- **Backend:** Express + TypeScript + Prisma
- **Database:** PostgreSQL
- **Testing:** Vitest, Playwright (desktop + mobile), Bun Test

## Quick Start

```bash
# Install dependencies
bun install

# Set up database
cd backend && bun run db:push

# Run dev servers
bun run dev

# Run tests
bun run validate
```

## Project Structure

```
├── backend/          # Express API + Prisma
├── frontend/         # React SPA
├── e2e/             # Playwright tests
└── .kiro/           # Requirements & steering docs
```

## Design Principles

- **3-click rule:** Any feature accessible within 3 taps
- **Simplicity:** Hide complexity until needed
- **Focus:** Budget tracking is core, everything supports it
- **Mobile-first:** Optimized for 63yo user on phone
- **Consistency:** Same patterns everywhere

## Next Steps

- Polish desktop experience (constrained widths, better layouts)
- Add data visualization (charts)
- Budget suggestions based on spending patterns
- Export functionality
- Performance optimizations

## Documentation

See `.kiro/requirements/` for detailed specifications and `.kiro/steering/` for design principles.
