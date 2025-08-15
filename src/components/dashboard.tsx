"use client";

import React, { useState, useCallback } from 'react';
import { mockTransactions } from '@/lib/mock-data';
import type { Transaction } from '@/lib/types';
import { CsvUploader } from './csv-uploader';
import { BudgetSummary } from './budget-summary';
import { TransactionTable } from './transaction-table';

export function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);

  const handleUpdateTransaction = useCallback((updatedTransaction: Transaction) => {
    setTransactions(prev =>
      prev.map(t => t.id === updatedTransaction.id ? updatedTransaction : t)
    );
  }, []);

  const handleAddTransactions = (newTransactions: Transaction[]) => {
    // A real app would check for duplicates
    setTransactions(prev => [...newTransactions, ...prev]);
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <CsvUploader onUpload={handleAddTransactions} />
        </div>
        <div className="lg:col-span-2">
          <BudgetSummary transactions={transactions} />
        </div>
      </div>
      <div>
        <TransactionTable transactions={transactions} onUpdateTransaction={handleUpdateTransaction} />
      </div>
    </div>
  );
}
