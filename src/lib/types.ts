import type { LucideIcon } from 'lucide-react';

export const CATEGORIES = [
  'Groceries',
  'Entertainment',
  'Utilities',
  'Transport',
  'Health',
  'Shopping',
  'Other',
] as const;

export type Category = (typeof CATEGORIES)[number] | 'Uncategorized';

export type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: Category;
};

export type CategoryInfo = {
  icon: LucideIcon;
  color: string;
};
