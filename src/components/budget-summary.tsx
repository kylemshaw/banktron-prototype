"use client";

import React, { useMemo } from 'react';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Transaction } from '@/lib/types';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

interface BudgetSummaryProps {
  transactions: Transaction[];
}

export function BudgetSummary({ transactions }: BudgetSummaryProps) {
  const spendingByCategory = useMemo(() => {
    const spending = transactions
      .filter(t => t.amount < 0 && t.category !== 'Uncategorized' && t.category !== 'Other')
      .reduce((acc, t) => {
        const category = t.category;
        const amount = Math.abs(t.amount);
        if (!acc[category]) {
          acc[category] = 0;
        }
        acc[category] += amount;
        return acc;
      }, {} as Record<string, number>);

    return Object.entries(spending)
      .map(([name, total]) => ({ name, total }))
      .sort((a, b) => b.total - a.total);

  }, [transactions]);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Budget Summary</CardTitle>
        <CardDescription>Your spending by category for the selected period.</CardDescription>
      </CardHeader>
      <CardContent>
        {spendingByCategory.length > 0 ? (
          <ChartContainer config={{}} className="min-h-[250px] w-full">
            <BarChart
              accessibilityLayer
              data={spendingByCategory}
              margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
            >
              <XAxis
                dataKey="name"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${value}`}
              />
              <ChartTooltip
                cursor={{ fill: 'hsl(var(--muted))' }}
                content={
                  <ChartTooltipContent
                    formatter={(value) => `$${Number(value).toFixed(2)}`}
                    labelClassName="font-bold"
                    indicator="dot"
                  />
                }
              />
              <Bar
                dataKey="total"
                fill="hsl(var(--primary))"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ChartContainer>
        ) : (
          <div className="flex items-center justify-center h-[250px] text-muted-foreground">
            No spending data to display.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
