import type { Response } from 'express';
import type { AuthRequest } from '../middleware/auth';
import { PrismaClient } from '@prisma/client';
import { setBudgetSchema } from '../utils/budgetValidation';

const prisma = new PrismaClient();

export const getBudgets = async (req: AuthRequest, res: Response) => {
  try {
    const now = new Date();
    const month = req.query.month ? parseInt(req.query.month as string) : now.getMonth() + 1;
    const year = req.query.year ? parseInt(req.query.year as string) : now.getFullYear();

    const budgets = await prisma.budget.findMany({
      where: {
        userId: req.userId,
        month,
        year,
      },
      include: {
        category: true,
      },
    });

    // Get actual spending for each category
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);

    const expenses = await prisma.expense.findMany({
      where: {
        userId: req.userId,
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
    });

    const spendingByCategory = expenses.reduce((acc, expense) => {
      if (expense.categoryId) {
        acc[expense.categoryId] = (acc[expense.categoryId] || 0) + expense.amount;
      }
      return acc;
    }, {} as Record<string, number>);

    const budgetsWithSpending = budgets.map(budget => ({
      ...budget,
      spent: spendingByCategory[budget.categoryId] || 0,
      remaining: budget.amount - (spendingByCategory[budget.categoryId] || 0),
    }));

    res.json({ budgets: budgetsWithSpending, month, year });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch budgets' });
  }
};

export const setBudget = async (req: AuthRequest, res: Response) => {
  try {
    const data = setBudgetSchema.parse(req.body);

    // Verify category belongs to user
    const category = await prisma.category.findFirst({
      where: {
        id: data.categoryId,
        userId: req.userId,
      },
    });

    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    const budget = await prisma.budget.upsert({
      where: {
        userId_categoryId_month_year: {
          userId: req.userId!,
          categoryId: data.categoryId,
          month: data.month,
          year: data.year,
        },
      },
      update: {
        amount: data.amount,
      },
      create: {
        userId: req.userId!,
        categoryId: data.categoryId,
        amount: data.amount,
        month: data.month,
        year: data.year,
      },
      include: {
        category: true,
      },
    });

    res.json({ budget });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: 'Invalid input', details: error.errors });
    }
    res.status(500).json({ error: 'Failed to set budget' });
  }
};

export const deleteBudget = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const existing = await prisma.budget.findFirst({
      where: { id: id as string, userId: req.userId },
    });

    if (!existing) {
      return res.status(404).json({ error: 'Budget not found' });
    }

    await prisma.budget.delete({
      where: { id: id as string },
    });

    res.json({ message: 'Budget deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete budget' });
  }
};
