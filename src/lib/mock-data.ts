import type { Transaction } from './types';

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    date: '2024-07-26',
    description: 'Grocery Store Run',
    amount: -75.43,
    category: 'Groceries',
  },
  {
    id: '2',
    date: '2024-07-25',
    description: 'Spotify Subscription',
    amount: -10.99,
    category: 'Entertainment',
  },
  {
    id: '3',
    date: '2024-07-25',
    description: 'Electric Bill',
    amount: -120.0,
    category: 'Utilities',
  },
  {
    id: '4',
    date: '2024-07-24',
    description: 'Gas Station',
    amount: -45.50,
    category: 'Transport',
  },
  {
    id: '5',
    date: '2024-07-23',
    description: 'Pharmacy Purchase',
    amount: -22.15,
    category: 'Health',
  },
  {
    id: '6',
    date: '2024-07-22',
    description: 'Online Clothing Store',
    amount: -150.8,
    category: 'Shopping',
  },
  {
    id: '7',
    date: '2024-07-21',
    description: 'VENMO*PAYMENT',
    amount: -30.0,
    category: 'Uncategorized',
  },
  {
    id: '8',
    date: '2024-07-20',
    description: 'Monthly Paycheck',
    amount: 2500.0,
    category: 'Other',
  },
  {
    id: '9',
    date: '2024-07-19',
    description: 'TICKETMASTER*CONCERT',
    amount: -210.55,
    category: 'Uncategorized',
  },
  {
    id: '10',
    date: '2024-07-18',
    description: 'Coffee Shop',
    amount: -5.75,
    category: 'Groceries',
  },
  {
    id: '11',
    date: '2024-06-30',
    description: 'Corner Store Purchase',
    amount: -12.41,
    category: 'Uncategorized'
  },
   {
    id: '12',
    date: '2024-06-28',
    description: 'Movie Tickets',
    amount: -32.00,
    category: 'Entertainment',
  }
];
