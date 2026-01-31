# UI/UX Design

## Page Structure

### 1. Login/Register Page
- Simple form with username/password fields
- Toggle between login and register modes
- Clear error messages
- "Login" and "Register" buttons
- No email field (MVP)

### 2. Dashboard (Home)
- **Header:** App name, user menu (settings, logout)
- **Summary Cards:**
  - Total Income (current month)
  - Total Expenses (current month)
  - Remaining Budget
  - Savings Progress
- **Category Breakdown:**
  - List of categories with progress bars
  - Budgeted vs Actual amounts
  - Color-coded (green = under, red = over)
- **Floating Action Button:** Quick add expense (bottom right)

### 3. Add/Edit Expense
- Date picker (defaults to today)
- Amount input (dollars only, numeric keyboard on mobile)
- Category/Subcategory dropdown
- Notes textarea (optional)
- Recurring checkbox
- Save and Cancel buttons

### 4. Add/Edit Income
- Date picker
- Amount input
- Source input field
- Notes textarea (optional)
- Save and Cancel buttons

### 5. History/Charts
- **Time Period Selector:** Tabs or buttons (1M, 3M, 6M, 1Y)
- **Category Filter:** Checkboxes or chips to toggle categories
- **Charts:**
  - **Line/Bar Chart:** Spending over time
  - **Pie Chart:** Current month breakdown by category
  - Toggle between chart types
- **Transaction List:** Recent transactions below chart
  - Date, Category, Amount
  - Edit/Delete icons
  - Infinite scroll or pagination

### 6. Budget Setup
- **Monthly Budget Section:**
  - List of categories/subcategories
  - Budget amount input next to each
  - "Suggest Budget" button (shows suggestions based on history)
- **Savings Target Section:**
  - Monthly savings goal input
- Save button at bottom

### 7. Categories Management
- List of categories with subcategories (nested/indented)
- Color indicator next to each category
- Add Category button
- Add Subcategory button (when category selected)
- Edit/Delete icons per category
- **Edit Modal:**
  - Name input
  - Color picker
  - Save/Cancel buttons

### 8. Settings
- **Account Section:**
  - Username display
  - Change password (v2)
- **Data Section:**
  - Export Data button (CSV/JSON options)
- **Preferences:**
  - Dark mode toggle
- **Danger Zone:**
  - Delete Account button (red, with confirmation modal)
- Logout button

## Navigation

### Bottom Navigation Bar (Mobile)
- Dashboard (Home icon)
- History (Chart icon)
- Add (Plus icon - opens quick add)
- Budget (Target icon)
- Settings (Gear icon)

### Desktop Navigation
- Sidebar with same options
- Collapsible on smaller screens

## Design Guidelines

### Mobile Optimization
- Minimum touch target: 44px × 44px
- Large, readable fonts (16px minimum body text)
- Adequate spacing between interactive elements (8px minimum)
- Bottom navigation for thumb-friendly access
- Floating action button for primary action
- Full-width forms on mobile

### Typography
- Headings: Bold, 24-32px
- Body: Regular, 16-18px
- Labels: Medium, 14-16px
- Small text: 12-14px (use sparingly)

### Color System

**Light Mode:**
- Background: White (#FFFFFF)
- Surface: Light gray (#F5F5F5)
- Primary: Blue (#3B82F6)
- Success: Green (#10B981)
- Danger: Red (#EF4444)
- Text: Dark gray (#1F2937)
- Text secondary: Medium gray (#6B7280)

**Dark Mode:**
- Background: Dark gray (#111827)
- Surface: Slightly lighter gray (#1F2937)
- Primary: Light blue (#60A5FA)
- Success: Light green (#34D399)
- Danger: Light red (#F87171)
- Text: White (#F9FAFB)
- Text secondary: Light gray (#D1D5DB)

**Category Colors (User Customizable):**
- Default palette: 12 distinct colors
- Hex color picker for custom colors

### Visual Indicators

**Budget Status:**
- Green progress bar: Under budget
- Yellow progress bar: 80-100% of budget
- Red progress bar: Over budget

**Savings Progress:**
- Green: Meeting or exceeding target
- Yellow: 50-99% of target
- Red: Below 50% of target

### Loading States
- Skeleton screens for initial data load
- Spinner for actions (save, delete)
- Disabled state for buttons during processing

### Feedback
- Toast notifications for success/error
- Position: Top center on mobile, top right on desktop
- Auto-dismiss after 3-5 seconds
- Success: Green background
- Error: Red background
- Info: Blue background

### Modals/Dialogs
- Confirmation for destructive actions (delete account, delete category)
- Clear "Confirm" and "Cancel" buttons
- Overlay darkens background
- Centered on screen
- Dismissible by clicking outside or pressing Escape

### Forms
- Clear labels above inputs
- Placeholder text for guidance
- Inline validation (show errors on blur)
- Error messages in red below field
- Required fields marked with asterisk
- Submit button disabled until valid

### Empty States
- Friendly message when no data
- Call-to-action button to add first item
- Simple illustration or icon

## Accessibility

- High contrast in both light and dark modes
- Clear focus indicators (blue outline)
- Descriptive labels for screen readers
- Error messages in plain language
- Keyboard navigation support
- ARIA labels where needed

## Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## Animations

- Keep minimal for performance
- Smooth transitions (200-300ms)
- Fade in/out for modals
- Slide up for bottom sheets (mobile)
- No animations for critical actions
