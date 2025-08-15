"use client";

import React, { useState, useCallback, useMemo } from 'react';
import { mockTransactions } from '@/lib/mock-data';
import type { Transaction } from '@/lib/types';
import { CsvUploader } from './csv-uploader';
import { BudgetSummary } from './budget-summary';
import { TransactionTable } from './transaction-table';
import { DateRangePicker } from './date-range-picker';
import { DateRange } from 'react-day-picker';
import { subDays, startOfMonth, endOfMonth } from 'date-fns';

export function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: startOfMonth(new Date()),
    to: endOfMonth(new Date()),
  });

  const handleUpdateTransaction = useCallback((updatedTransaction: Transaction) => {
    setTransactions(prev =>
      prev.map(t => t.id === updatedTransaction.id ? updatedTransaction : t)
    );
  }, []);

  const handleAddTransactions = (newTransactions: Transaction[]) => {
    // A real app would check for duplicates
    setTransactions(prev => [...newTransactions, ...prev]);
  };
  
  const filteredTransactions = useMemo(() => {
    if (!dateRange?.from) return transactions;
    const fromDate = dateRange.from;
    const toDate = dateRange.to ?? fromDate; // If no 'to' date, use 'from' date for single day
    
    return transactions.filter(t => {
      const transactionDate = new Date(t.date);
      // Adjust for timezone differences by only comparing dates
      transactionDate.setUTCHours(0,0,0,0);
      const from = new Date(fromDate);
      from.setUTCHours(0,0,0,0);
      const to = new Date(toDate);
      to.setUTCHours(0,0,0,0);

      return transactionDate >= from && transactionDate <= to;
    });
  }, [transactions, dateRange]);


  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold font-headline">Dashboard</h2>
        <DateRangePicker
            range={dateRange}
            onRangeChange={setDateRange}
            className="hidden md:flex"
        />
      </div>
      <div className="md:hidden mb-4">
         <DateRangePicker
            range={dateRange}
            onRangeChange={setDateRange}
          />
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <CsvUploader onUpload={handleAddTransactions} />
        </div>
        <div className="lg:col-span-2">
          <BudgetSummary transactions={filteredTransactions} />
        </div>
      </div>
      <div>
        <TransactionTable transactions={filteredTransactions} onUpdateTransaction={handleUpdateTransaction} />
      </div>
    </div>
  );
}
