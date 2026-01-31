import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface CategorySeed {
  name: string;
  color: string;
  subcategories?: string[];
}

const defaultCategories: CategorySeed[] = [
  {
    name: 'Housing',
    color: '#EF4444',
    subcategories: ['Rent', 'Mortgage', 'Property Tax', 'Home Insurance'],
  },
  {
    name: 'Utilities',
    color: '#F59E0B',
    subcategories: ['Electric', 'Gas', 'Water'],
  },
  { name: 'Internet', color: '#10B981' },
  { name: 'Phone', color: '#14B8A6' },
  {
    name: 'Transportation',
    color: '#3B82F6',
    subcategories: ['Car Payment', 'Gas', 'Maintenance', 'Auto Insurance'],
  },
  { name: 'Groceries', color: '#EC4899' },
  { name: 'Dining Out', color: '#F97316' },
  { name: 'Entertainment', color: '#06B6D4' },
  { name: 'Healthcare', color: '#8B5CF6' },
  { name: 'Personal Care', color: '#A855F7' },
  { name: 'Miscellaneous', color: '#6B7280' },
];

export async function seedDefaultCategories(userId: string) {
  for (const category of defaultCategories) {
    const parent = await prisma.category.create({
      data: {
        userId,
        name: category.name,
        color: category.color,
        isDefault: true,
      },
    });

    if (category.subcategories) {
      for (const subName of category.subcategories) {
        await prisma.category.create({
          data: {
            userId,
            name: subName,
            color: category.color,
            parentId: parent.id,
            isDefault: true,
          },
        });
      }
    }
  }
}
