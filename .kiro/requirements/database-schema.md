# Database Schema

## Users

```sql
id              UUID PRIMARY KEY
username        VARCHAR(50) UNIQUE NOT NULL
password_hash   VARCHAR(255) NOT NULL
created_at      TIMESTAMP DEFAULT NOW()
updated_at      TIMESTAMP DEFAULT NOW()
```

## Categories

```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES Users(id) ON DELETE CASCADE
name            VARCHAR(100) NOT NULL
color           VARCHAR(7) NOT NULL -- hex color (#RRGGBB)
parent_id       UUID REFERENCES Categories(id) ON DELETE CASCADE -- NULL for top-level
is_default      BOOLEAN DEFAULT FALSE
created_at      TIMESTAMP DEFAULT NOW()
```

**Notes:**
- `parent_id` NULL = top-level category
- `parent_id` set = subcategory
- One level nesting only

## Budgets

```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES Users(id) ON DELETE CASCADE
category_id     UUID REFERENCES Categories(id) ON DELETE CASCADE
amount          INTEGER NOT NULL -- dollars only
month           INTEGER NOT NULL -- 1-12
year            INTEGER NOT NULL
created_at      TIMESTAMP DEFAULT NOW()

UNIQUE(user_id, category_id, month, year)
```

**Notes:**
- Amount stored as integer (dollars, no cents)
- One budget per category per month

## Expenses

```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES Users(id) ON DELETE CASCADE
category_id     UUID REFERENCES Categories(id) ON DELETE SET NULL
amount          INTEGER NOT NULL -- dollars only
date            DATE NOT NULL
notes           TEXT
is_recurring    BOOLEAN DEFAULT FALSE
created_at      TIMESTAMP DEFAULT NOW()
updated_at      TIMESTAMP DEFAULT NOW()
```

**Notes:**
- `category_id` can be NULL if category deleted
- `is_recurring` is informational only (no auto-creation)

## Income

```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES Users(id) ON DELETE CASCADE
amount          INTEGER NOT NULL -- dollars only
date            DATE NOT NULL
source          VARCHAR(255)
notes           TEXT
created_at      TIMESTAMP DEFAULT NOW()
updated_at      TIMESTAMP DEFAULT NOW()
```

## SavingsTargets

```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES Users(id) ON DELETE CASCADE
amount          INTEGER NOT NULL -- dollars only
month           INTEGER NOT NULL -- 1-12
year            INTEGER NOT NULL
created_at      TIMESTAMP DEFAULT NOW()

UNIQUE(user_id, month, year)
```

**Notes:**
- One savings target per month per user

## Indexes

```sql
-- Performance indexes
CREATE INDEX idx_expenses_user_date ON Expenses(user_id, date DESC);
CREATE INDEX idx_income_user_date ON Income(user_id, date DESC);
CREATE INDEX idx_categories_user ON Categories(user_id);
CREATE INDEX idx_budgets_user_month ON Budgets(user_id, month, year);
```

## Data Types

- **UUID**: Primary keys and foreign keys
- **INTEGER**: All monetary amounts (dollars only)
- **DATE**: Transaction dates (no time component)
- **TIMESTAMP**: Audit timestamps (created_at, updated_at)
- **VARCHAR**: Limited text fields
- **TEXT**: Unlimited text (notes)
- **BOOLEAN**: Flags
