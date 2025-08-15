"use client";

import React, { useState } from 'react';
import { suggestTransactionCategories } from '@/ai/flows/suggest-transaction-categories';
import type { Transaction, Category } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Sparkles, Check, X, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AICategorySuggesterProps {
  transaction: Transaction;
  onUpdateTransaction: (transaction: Transaction) => void;
}

export function AICategorySuggester({ transaction, onUpdateTransaction }: AICategorySuggesterProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<{ category: string; confidence: number } | null>(null);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const { toast } = useToast();

  const handleGetSuggestion = async () => {
    setIsLoading(true);
    setSuggestion(null);
    try {
      const result = await suggestTransactionCategories({
        transactionDescription: transaction.description,
      });
      setSuggestion({
        category: result.suggestedCategory,
        confidence: result.confidenceScore,
      });
    } catch (error) {
      console.error("AI suggestion failed:", error);
      toast({
        variant: "destructive",
        title: "AI Suggestion Failed",
        description: "Could not get a suggestion at this time.",
      });
      setPopoverOpen(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAccept = () => {
    if (suggestion) {
      onUpdateTransaction({ ...transaction, category: suggestion.category as Category });
      setPopoverOpen(false);
    }
  };

  const handleDecline = () => {
    setPopoverOpen(false);
  };

  return (
    <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-primary/80 hover:text-primary"
          onClick={handleGetSuggestion}
          aria-label="Get AI Suggestion"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-60" align="end">
        {suggestion && !isLoading ? (
          <div className="space-y-4">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Suggested Category</p>
              <p className="font-bold text-lg">{suggestion.category}</p>
              <p className="text-xs text-muted-foreground">
                Confidence: {Math.round(suggestion.confidence * 100)}%
              </p>
            </div>
            <div className="flex justify-around">
              <Button size="sm" variant="outline" className="border-red-500 text-red-500 hover:bg-red-50 hover:text-red-600" onClick={handleDecline}>
                <X className="h-4 w-4 mr-1" /> Decline
              </Button>
              <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={handleAccept}>
                <Check className="h-4 w-4 mr-1" /> Accept
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center p-4">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
