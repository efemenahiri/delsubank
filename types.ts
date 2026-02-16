
export interface User {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  accountNumber: string;
  balance: number;
  accountType: 'Savings' | 'Current' | 'Student';
}

export interface Transaction {
  id: string;
  type: 'Credit' | 'Debit';
  category: 'Food' | 'Transport' | 'Shopping' | 'Utilities' | 'Betting' | 'Income' | 'Transfer';
  amount: number;
  date: string;
  description: string;
  recipient?: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  icon: string;
}

export interface Investment {
  id: string;
  name: string;
  type: string;
  risk: 'Low' | 'Medium' | 'High';
  roi: string;
  description: string;
}
