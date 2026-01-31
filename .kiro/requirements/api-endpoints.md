# API Endpoints

## Authentication

### Register User
```
POST /api/auth/register
Body: { username: string, password: string }
Response: { user: { id, username }, token: string }
```

### Login User
```
POST /api/auth/login
Body: { username: string, password: string }
Response: { user: { id, username }, token: string }
```

### Delete Account
```
DELETE /api/auth/account
Headers: Authorization: Bearer <token>
Response: { message: string }
```

## Categories

### Get Categories
```
GET /api/categories
Headers: Authorization: Bearer <token>
Response: { categories: Category[] }
```

### Create Category
```
POST /api/categories
Headers: Authorization: Bearer <token>
Body: { name: string, color: string, parent_id?: string }
Response: { category: Category }
```

### Update Category
```
PUT /api/categories/:id
Headers: Authorization: Bearer <token>
Body: { name?: string, color?: string }
Response: { category: Category }
```

### Delete Category
```
DELETE /api/categories/:id
Headers: Authorization: Bearer <token>
Response: { message: string }
```

## Expenses

### Get Expenses
```
GET /api/expenses?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD&category_id=uuid
Headers: Authorization: Bearer <token>
Response: { expenses: Expense[] }
```

### Create Expense
```
POST /api/expenses
Headers: Authorization: Bearer <token>
Body: { 
  amount: number, 
  date: string, 
  category_id: string, 
  notes?: string,
  is_recurring?: boolean 
}
Response: { expense: Expense }
```

### Update Expense
```
PUT /api/expenses/:id
Headers: Authorization: Bearer <token>
Body: { amount?, date?, category_id?, notes?, is_recurring? }
Response: { expense: Expense }
```

### Delete Expense
```
DELETE /api/expenses/:id
Headers: Authorization: Bearer <token>
Response: { message: string }
```

## Income

### Get Income
```
GET /api/income?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD
Headers: Authorization: Bearer <token>
Response: { income: Income[] }
```

### Create Income
```
POST /api/income
Headers: Authorization: Bearer <token>
Body: { amount: number, date: string, source?: string, notes?: string }
Response: { income: Income }
```

### Update Income
```
PUT /api/income/:id
Headers: Authorization: Bearer <token>
Body: { amount?, date?, source?, notes? }
Response: { income: Income }
```

### Delete Income
```
DELETE /api/income/:id
Headers: Authorization: Bearer <token>
Response: { message: string }
```

## Budgets

### Get Budgets
```
GET /api/budgets?month=1-12&year=YYYY
Headers: Authorization: Bearer <token>
Response: { budgets: Budget[] }
```

### Create/Update Budget
```
POST /api/budgets
Headers: Authorization: Bearer <token>
Body: { category_id: string, amount: number, month: number, year: number }
Response: { budget: Budget }
```

### Delete Budget
```
DELETE /api/budgets/:id
Headers: Authorization: Bearer <token>
Response: { message: string }
```

### Get Budget Suggestions
```
GET /api/budgets/suggestions?category_id=uuid
Headers: Authorization: Bearer <token>
Response: { suggestions: { category_id: string, suggested_amount: number }[] }
```

## Savings

### Get Savings Targets
```
GET /api/savings/targets?month=1-12&year=YYYY
Headers: Authorization: Bearer <token>
Response: { targets: SavingsTarget[] }
```

### Set Savings Target
```
POST /api/savings/targets
Headers: Authorization: Bearer <token>
Body: { amount: number, month: number, year: number }
Response: { target: SavingsTarget }
```

### Get Savings Progress
```
GET /api/savings/progress?month=1-12&year=YYYY
Headers: Authorization: Bearer <token>
Response: { 
  target: number, 
  actual: number, 
  income: number, 
  expenses: number 
}
```

## Dashboard

### Get Current Month Summary
```
GET /api/dashboard/current-month
Headers: Authorization: Bearer <token>
Response: {
  income: number,
  expenses: number,
  budget: number,
  savings: number,
  categories: {
    id: string,
    name: string,
    budgeted: number,
    spent: number,
    remaining: number
  }[]
}
```

### Get Statistics
```
GET /api/dashboard/stats?period=1M|3M|6M|1Y&category_ids=uuid,uuid
Headers: Authorization: Bearer <token>
Response: {
  period: string,
  data: {
    date: string,
    amount: number,
    category_id: string
  }[]
}
```

## Data Export

### Export Expenses
```
GET /api/export/expenses?format=csv|json
Headers: Authorization: Bearer <token>
Response: File download
```

### Export Income
```
GET /api/export/income?format=csv|json
Headers: Authorization: Bearer <token>
Response: File download
```

### Export All Data
```
GET /api/export/all?format=json
Headers: Authorization: Bearer <token>
Response: File download (JSON only)
```

## Error Responses

All endpoints return errors in this format:
```json
{
  "error": "Error message",
  "details": ["Validation error 1", "Validation error 2"]
}
```

**Status Codes:**
- 200: Success
- 201: Created
- 400: Bad Request (validation errors)
- 401: Unauthorized (missing/invalid token)
- 403: Forbidden (not owner of resource)
- 404: Not Found
- 500: Internal Server Error
