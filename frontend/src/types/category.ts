export interface Category {
  id: string;
  name: string;
  color: string;
  parentId: string | null;
  isDefault: boolean;
  createdAt: string;
  children?: Category[];
}

export interface CreateCategoryInput {
  name: string;
  color: string;
  parentId?: string;
}

export interface UpdateCategoryInput {
  name?: string;
  color?: string;
}
