
import React from 'react';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  ShoppingBag, 
  Car, 
  Utensils, 
  Zap, 
  TrendingUp, 
  ShieldCheck, 
  Smartphone,
  Globe,
  Trophy
} from 'lucide-react';
import { Transaction, Investment } from './types';

export const MOCK_USER = {
  id: '1',
  fullName: 'Alexander Delsu',
  email: 'alex@delsu.edu',
  phoneNumber: '+234 800 000 0000',
  accountNumber: '3129845561',
  balance: 1450250.75,
  accountType: 'Student' as const,
};

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', type: 'Debit', category: 'Food', amount: 5000, date: '2024-05-10', description: 'Chicken Republic' },
  { id: '2', type: 'Credit', category: 'Income', amount: 50000, date: '2024-05-09', description: 'Allowance from Home' },
  { id: '3', type: 'Debit', category: 'Utilities', amount: 2500, date: '2024-05-08', description: 'PHCN Token' },
  { id: '4', type: 'Debit', category: 'Shopping', amount: 15000, date: '2024-05-07', description: 'New Sneakers' },
  { id: '5', type: 'Debit', category: 'Betting', amount: 1000, date: '2024-05-06', description: 'SportyBet Wallet' },
  { id: '6', type: 'Credit', category: 'Income', amount: 120000, date: '2024-05-05', description: 'Freelance Design' },
];

export const INVESTMENTS: Investment[] = [
  { id: '1', name: 'Fixed Deposit', type: 'Savings', risk: 'Low', roi: '8.5% p.a.', description: 'Stable returns with zero risk to principal.' },
  { id: '2', name: 'Agro-Tech Funds', type: 'Mutual Fund', risk: 'Medium', roi: '15% p.a.', description: 'Support local farmers and earn consistent returns.' },
  { id: '3', name: 'Crypto Index', type: 'Crypto', risk: 'High', roi: '25% - 100%+', description: 'A basket of top performing cryptocurrencies.' },
];

export const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Food: <Utensils size={18} />,
  Transport: <Car size={18} />,
  Shopping: <ShoppingBag size={18} />,
  Utilities: <Zap size={18} />,
  Income: <ArrowDownLeft size={18} />,
  Transfer: <ArrowUpRight size={18} />,
  Betting: <Trophy size={18} />,
};

export const SERVICE_PROVIDERS = {
  Airtime: ['MTN', 'Airtel', 'Glo', '9mobile'],
  Internet: ['MTN Fiber', 'Spectranet', 'Smile', 'Airtel Broadband'],
  Betting: ['SportyBet', 'Bet9ja', '1xBet', 'BetKing'],
  Electricity: ['IKEDC', 'EKEDC', 'AEDC', 'PHED'],
};
