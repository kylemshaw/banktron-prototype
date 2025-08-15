"use client";

import React, { useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UploadCloud } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Transaction } from '@/lib/types';
import Papa from 'papaparse';

interface CsvUploaderProps {
  onUpload: (transactions: Transaction[]) => void;
}

export function CsvUploader({ onUpload }: CsvUploaderProps) {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      parseCsv(file);
    }
  };

  const parseCsv = (file: File) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const newTransactions: Transaction[] = results.data.map((row: any, index) => {
            if (!row.date || !row.description || !row.amount) {
              throw new Error(`Row ${index + 2} is missing required fields (date, description, amount).`);
            }
            const amount = parseFloat(row.amount);
            if (isNaN(amount)) {
                throw new Error(`Row ${index + 2}: Invalid amount value "${row.amount}".`);
            }
            return {
              id: `csv-${Date.now()}-${index}`,
              date: new Date(row.date).toISOString().split('T')[0],
              description: row.description,
              amount: amount,
              category: 'Uncategorized',
            };
          });

          onUpload(newTransactions);
          toast({
            title: "Upload Successful",
            description: `${newTransactions.length} transactions have been added.`,
          });
          // Reset file input
          if (fileInputRef.current) {
            fileInputRef.current.value = "";
          }

        } catch (error: any) {
           toast({
            variant: "destructive",
            title: "CSV Parsing Error",
            description: error.message || "Could not parse the CSV file.",
          });
        }
      },
      error: (error: any) => {
        toast({
          variant: "destructive",
          title: "Upload Failed",
          description: error.message || "An error occurred during file upload.",
        });
      },
    });
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Upload Transactions</CardTitle>
        <CardDescription>
          Upload a CSV file with your bank transactions.
          <a href="/transactions.csv" download className="text-primary hover:underline ml-1">
            Download sample CSV
          </a>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input type="file" accept=".csv" ref={fileInputRef} onChange={handleFileChange} />
         <Button onClick={() => fileInputRef.current?.click()} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
          <UploadCloud className="mr-2 h-4 w-4" />
          {fileInputRef.current?.files?.length ? 'Upload Another' : 'Upload CSV'}
        </Button>
      </CardContent>
    </Card>
  );
}
