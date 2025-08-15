"use client";

import React, { useState, useMemo } from 'react';
import {
  Car,
  Film,
  HeartPulse,
  HelpCircle,
  ShoppingCart,
  ShoppingBag,
  Zap,
  ArrowUpDown,
  ListFilter,
  MoreHorizontal
} from "lucide-react";
import type { Transaction, Category, CategoryInfo } from '@/lib/types';
import { CATEGORIES } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AICategorySuggester } from './ai-category-suggester';
import { DropdownMenu, DropdownMenuContent, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';

const categoryInfoMap: Record<Category, CategoryInfo> = {
  Groceries: { icon: ShoppingCart, color: "text-green-600" },
  Entertainment: { icon: Film, color: "text-rose-600" },
  Utilities: { icon: Zap, color: "text-yellow-600" },
  Transport: { icon: Car, color: "text-blue-600" },
  Health: { icon: HeartPulse, color: "text-red-600" },
  Shopping: { icon: ShoppingBag, color: "text-purple-600" },
  Other: { icon: HelpCircle, color: "text-gray-600" },
  Uncategorized: { icon: HelpCircle, color: "text-gray-500" },
};

type SortKey = keyof Transaction | '';

interface TransactionTableProps {
  transactions: Transaction[];
  onUpdateTransaction: (transaction: Transaction) => void;
}

export function TransactionTable({ transactions, onUpdateTransaction }: TransactionTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  const sortedAndFilteredTransactions = useMemo(() => {
    let filtered = [...transactions];
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(t => t.category === categoryFilter);
    }

    if (sortKey) {
      filtered.sort((a, b) => {
        const aValue = a[sortKey];
        const bValue = b[sortKey];
        
        let comparison = 0;
        if (aValue > bValue) {
          comparison = 1;
        } else if (aValue < bValue) {
          comparison = -1;
        }
        return sortDirection === 'asc' ? comparison : -comparison;
      });
    }
    return filtered;
  }, [transactions, sortKey, sortDirection, categoryFilter]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline">All Transactions</CardTitle>
          <CardDescription>View, sort, and categorize your transactions.</CardDescription>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              <ListFilter className="mr-2 h-4 w-4" />
              Filter
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Filter by Category</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup value={categoryFilter} onValueChange={setCategoryFilter}>
              <DropdownMenuRadioItem value="all">All</DropdownMenuRadioItem>
              {CATEGORIES.map(cat => (
                <DropdownMenuRadioItem key={cat} value={cat}>{cat}</DropdownMenuRadioItem>
              ))}
               <DropdownMenuRadioItem value="Uncategorized">Uncategorized</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead onClick={() => handleSort('date')} className="cursor-pointer">
                  <div className="flex items-center gap-2">Date <ArrowUpDown className="h-4 w-4" /></div>
                </TableHead>
                <TableHead>Description</TableHead>
                <TableHead onClick={() => handleSort('amount')} className="cursor-pointer text-right">
                   <div className="flex items-center justify-end gap-2">Amount <ArrowUpDown className="h-4 w-4" /></div>
                </TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedAndFilteredTransactions.map(t => {
                const info = categoryInfoMap[t.category] ?? { icon: HelpCircle, color: "text-gray-500" };
                const Icon = info.icon;
                return (
                  <TableRow key={t.id} className="transition-colors hover:bg-muted/50">
                    <TableCell>{formatDate(t.date)}</TableCell>
                    <TableCell className="font-medium">{t.description}</TableCell>
                    <TableCell className={`text-right font-mono ${t.amount < 0 ? 'text-foreground' : 'text-green-600'}`}>
                      {formatCurrency(t.amount)}
                    </TableCell>
                    <TableCell>
                      {t.category === 'Uncategorized' ? (
                        <Select
                          onValueChange={(value: Category) => onUpdateTransaction({ ...t, category: value })}
                        >
                          <SelectTrigger className="w-[180px] h-9">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            {CATEGORIES.map(cat => (
                              <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : (
                        <Badge variant="outline" className="flex items-center gap-2 w-fit">
                          <Icon className={`h-4 w-4 ${info.color}`} />
                          <span>{t.category}</span>
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                       {t.category === 'Uncategorized' ? (
                          <AICategorySuggester transaction={t} onUpdateTransaction={onUpdateTransaction} />
                        ) : (
                          <div className="flex justify-end">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
         {sortedAndFilteredTransactions.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No transactions found for the selected filter.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
