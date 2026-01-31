import type { Request, Response } from 'express';
import type { AuthRequest } from '../middleware/auth';
import { PrismaClient } from '@prisma/client';
import { createIncomeSchema, updateIncomeSchema } from '../utils/incomeValidation';

const prisma = new PrismaClient();

export const getIncome = async (req: AuthRequest, res: Response) => {
  try {
    const income = await prisma.income.findMany({
      where: { userId: req.userId },
      orderBy: { date: 'desc' },
    });

    res.json({ income });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch income' });
  }
};

export const createIncome = async (req: AuthRequest, res: Response) => {
  try {
    const data = createIncomeSchema.parse(req.body);

    const income = await prisma.income.create({
      data: {
        userId: req.userId!,
        amount: data.amount,
        date: new Date(data.date),
        source: data.source,
        notes: data.notes,
      },
    });

    res.status(201).json({ income });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: 'Invalid input', details: error.errors });
    }
    res.status(500).json({ error: 'Failed to create income' });
  }
};

export const updateIncome = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const data = updateIncomeSchema.parse(req.body);

    const existing = await prisma.income.findFirst({
      where: { id: id as string, userId: req.userId },
    });

    if (!existing) {
      return res.status(404).json({ error: 'Income not found' });
    }

    const income = await prisma.income.update({
      where: { id: id as string },
      data: {
        ...(data.amount !== undefined && { amount: data.amount }),
        ...(data.date !== undefined && { date: new Date(data.date) }),
        ...(data.source !== undefined && { source: data.source }),
        ...(data.notes !== undefined && { notes: data.notes }),
      },
    });

    res.json({ income });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: 'Invalid input', details: error.errors });
    }
    res.status(500).json({ error: 'Failed to update income' });
  }
};

export const deleteIncome = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const existing = await prisma.income.findFirst({
      where: { id: id as string, userId: req.userId },
    });

    if (!existing) {
      return res.status(404).json({ error: 'Income not found' });
    }

    await prisma.income.delete({
      where: { id: id as string },
    });

    res.json({ message: 'Income deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete income' });
  }
};
