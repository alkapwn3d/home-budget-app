import type { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { createExpenseSchema, updateExpenseSchema } from '../utils/expenseValidation';
import type { AuthRequest } from '../middleware/auth';

const prisma = new PrismaClient();

export const getExpenses = async (req: AuthRequest, res: Response) => {
  try {
    const { startDate, endDate, categoryId } = req.query;

    const where: any = { userId: req.userId };

    if (startDate && endDate) {
      where.date = {
        gte: new Date(startDate as string),
        lte: new Date(endDate as string),
      };
    }

    if (categoryId) {
      where.categoryId = categoryId as string;
    }

    const expenses = await prisma.expense.findMany({
      where,
      include: {
        category: true,
      },
      orderBy: { date: 'desc' },
    });

    res.json({ expenses });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch expenses' });
  }
};

export const createExpense = async (req: AuthRequest, res: Response) => {
  try {
    const data = createExpenseSchema.parse(req.body);

    // Verify category belongs to user if provided
    if (data.categoryId) {
      const category = await prisma.category.findFirst({
        where: { id: data.categoryId, userId: req.userId },
      });

      if (!category) {
        return res.status(404).json({ error: 'Category not found' });
      }
    }

    const expense = await prisma.expense.create({
      data: {
        ...data,
        date: new Date(data.date),
        userId: req.userId!,
      },
      include: {
        category: true,
      },
    });

    res.status(201).json({ expense });
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Failed to create expense' });
    }
  }
};

export const updateExpense = async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id as string;
    const data = updateExpenseSchema.parse(req.body);

    // Verify expense exists and belongs to user
    const existing = await prisma.expense.findFirst({
      where: { id, userId: req.userId },
    });

    if (!existing) {
      return res.status(404).json({ error: 'Expense not found' });
    }

    // Verify category if provided
    if (data.categoryId) {
      const category = await prisma.category.findFirst({
        where: { id: data.categoryId, userId: req.userId },
      });

      if (!category) {
        return res.status(404).json({ error: 'Category not found' });
      }
    }

    const expense = await prisma.expense.update({
      where: { id },
      data: {
        ...data,
        date: data.date ? new Date(data.date) : undefined,
      },
      include: {
        category: true,
      },
    });

    res.json({ expense });
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Failed to update expense' });
    }
  }
};

export const deleteExpense = async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id as string;

    const existing = await prisma.expense.findFirst({
      where: { id, userId: req.userId },
    });

    if (!existing) {
      return res.status(404).json({ error: 'Expense not found' });
    }

    await prisma.expense.delete({
      where: { id },
    });

    res.json({ message: 'Expense deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete expense' });
  }
};
