"use client";

import React, { useState, useCallback, useMemo } from 'react';
import { mockTransactions } from '@/lib/mock-data';
import type { Transaction } from '@/lib/types';
import { CsvUploader } from './csv-uploader';
import { BudgetSummary } from './budget-summary';
import { TransactionTable } from './transaction-table';
import { DateRangePicker } from './date-range-picker';
import { DateRange } from 'react-day-picker';
import { startOfMonth, endOfMonth } from 'date-fns';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [showAll, setShowAll] = useState(false);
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
    if (showAll || !dateRange?.from) return transactions;
    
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
  }, [transactions, dateRange, showAll]);


  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-2xl font-bold font-headline">Dashboard</h2>
        <div className="flex items-center space-x-4">
           <div className="flex items-center space-x-2">
            <Switch id="show-all-switch" checked={showAll} onCheckedChange={setShowAll} />
            <Label htmlFor="show-all-switch">Show All</Label>
          </div>
          <DateRangePicker
            range={dateRange}
            onRangeChange={setDateRange}
            disabled={showAll}
          />
        </div>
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
