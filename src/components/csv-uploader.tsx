"use client";

import React, { useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UploadCloud } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Transaction } from '@/lib/types';

interface CsvUploaderProps {
  onUpload: (transactions: Transaction[]) => void;
}

export function CsvUploader({ onUpload }: CsvUploaderProps) {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = () => {
    // This is a simulation. In a real app, you would parse the CSV file here.
    // For example, using a library like papaparse.
    if (fileInputRef.current?.files?.length) {
      toast({
        title: "Upload Successful (Simulation)",
        description: "Your transactions have been added.",
      });
      // Here you would call onUpload with the parsed transactions.
    } else {
      toast({
        variant: "destructive",
        title: "No file selected",
        description: "Please select a CSV file to upload.",
      });
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Upload Transactions</CardTitle>
        <CardDescription>Upload a CSV file with your bank transactions.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input type="file" accept=".csv" ref={fileInputRef} />
        <Button onClick={handleUpload} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
          <UploadCloud className="mr-2 h-4 w-4" />
          Upload CSV
        </Button>
      </CardContent>
    </Card>
  );
}
