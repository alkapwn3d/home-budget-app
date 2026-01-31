# Features

## 1. Authentication

- User registration (username, password)
- User login (JWT token-based)
- Protected routes
- Account deletion with confirmation
- Session management (7-day token expiration)

**Out of scope:** Email, password reset

## 2. Category Management

- Hierarchical categories (one level: Category → Subcategory)
- Default categories provided on registration
- Create/edit/delete custom categories
- Color coding for visual distinction
- Budget setting at category OR subcategory level (user choice)

## 3. Expense Tracking

**Add expense:**
- Date (defaults to today, easy to change)
- Amount (whole dollars only)
- Category/Subcategory selection
- Notes (optional)
- Recurring flag (boolean, informational only)

**Operations:**
- Edit existing expenses
- Delete expenses
- View expense history with filters

## 4. Income Tracking

**Add income:**
- Date
- Amount (whole dollars)
- Source/Notes

**Operations:**
- Edit/delete income entries
- View income history

## 5. Budget Planning

- Set monthly budget per category or subcategory
- Set monthly savings target
- View planned vs actual spending
- Over/under budget indicators (green/red)
- Budget suggestions based on 3-6 month spending averages

## 6. Dashboard

**Current month overview:**
- Total income
- Total expenses
- Remaining budget
- Savings progress
- Per-category breakdown (planned vs actual)
- Visual indicators (green = under budget, red = over)

## 7. Data Visualization

**Interactive charts:**
- Time period selector: 1 Month, 3 Months, 6 Months, 1 Year
- Category filtering (toggle categories on/off)
- **Line/Bar charts:** Spending trends over time
- **Pie charts:** 
  - Current month spending by category
  - Budget allocation visualization
  - Actual vs planned comparison
- Average spending indicators
- Budget threshold lines
- Chart grouping options (subcategories separate or grouped)
- Budget threshold lines
- Chart grouping options (subcategories separate or grouped)

## 8. Data Management

- Export data (CSV/JSON format)
- Account deletion (removes all associated data)

## 9. UI/UX Features

- Mobile-first responsive design
- Dark mode support
- Large touch targets (44px minimum)
- Clear, simple labels
- Loading states and success feedback
- Intuitive navigation (3-4 main screens)
- Floating action button for quick expense entry
