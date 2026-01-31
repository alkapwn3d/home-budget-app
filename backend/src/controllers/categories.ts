import type { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { createCategorySchema, updateCategorySchema } from '../utils/categoryValidation';
import type { AuthRequest } from '../middleware/auth';

const prisma = new PrismaClient();

export const getCategories = async (req: AuthRequest, res: Response) => {
  try {
    const categories = await prisma.category.findMany({
      where: { userId: req.userId },
      include: {
        children: true,
      },
      orderBy: { createdAt: 'asc' },
    });

    res.json({ categories });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
};

export const createCategory = async (req: AuthRequest, res: Response) => {
  try {
    const data = createCategorySchema.parse(req.body);

    // If parentId provided, verify it exists and belongs to user
    if (data.parentId) {
      const parent = await prisma.category.findFirst({
        where: { id: data.parentId, userId: req.userId },
      });

      if (!parent) {
        return res.status(404).json({ error: 'Parent category not found' });
      }

      // Check if parent already has a parent (only 1 level nesting)
      if (parent.parentId) {
        return res.status(400).json({ error: 'Cannot create subcategory of a subcategory' });
      }
    }

    const category = await prisma.category.create({
      data: {
        ...data,
        userId: req.userId!,
      },
      include: {
        children: true,
      },
    });

    res.status(201).json({ category });
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Failed to create category' });
    }
  }
};

export const updateCategory = async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id as string;
    const data = updateCategorySchema.parse(req.body);

    // Verify category exists and belongs to user
    const existing = await prisma.category.findFirst({
      where: { id, userId: req.userId },
    });

    if (!existing) {
      return res.status(404).json({ error: 'Category not found' });
    }

    const category = await prisma.category.update({
      where: { id },
      data,
      include: {
        children: true,
      },
    });

    res.json({ category });
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Failed to update category' });
    }
  }
};

export const deleteCategory = async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id as string;

    // Verify category exists and belongs to user
    const existing = await prisma.category.findFirst({
      where: { id, userId: req.userId },
    });

    if (!existing) {
      return res.status(404).json({ error: 'Category not found' });
    }

    await prisma.category.delete({
      where: { id },
    });

    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete category' });
  }
};
