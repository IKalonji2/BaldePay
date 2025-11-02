export interface User {
  id: string;
  email: string;
  name: string;
  accountNumber: string;
}

export interface Transaction {
  id: string;
  type: 'buy' | 'send' | 'withdraw';
  amount: number;
  date: Date;
  recipient?: string;
}
