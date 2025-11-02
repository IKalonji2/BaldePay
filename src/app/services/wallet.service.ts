import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Transaction } from '../types';

@Injectable({
  providedIn: 'root'
})
export class WalletService {
  private balance$ = new BehaviorSubject<number>(1000);
  private transactions$ = new BehaviorSubject<Transaction[]>([]);

  constructor() {
    // Mock transactions
    this.transactions$.next([
      {
        id: '1',
        type: 'buy',
        amount: 500,
        date: new Date()
      },
      {
        id: '2',
        type: 'send',
        amount: 100,
        date: new Date(),
        recipient: 'Jane Doe'
      },
      {
        id: '3',
        type: 'withdraw',
        amount: 200,
        date: new Date()
      }
    ]);
  }

  getBalance() {
    return this.balance$.asObservable();
  }

  getTransactions() {
    return this.transactions$.asObservable();
  }

  buy(amount: number) {
    const newBalance = this.balance$.value + amount;
    this.balance$.next(newBalance);
    const newTransaction: Transaction = {
      id: (this.transactions$.value.length + 1).toString(),
      type: 'buy',
      amount: amount,
      date: new Date()
    };
    this.transactions$.next([...this.transactions$.value, newTransaction]);
  }

  send(amount: number, recipient: string) {
    const newBalance = this.balance$.value - amount;
    this.balance$.next(newBalance);
    const newTransaction: Transaction = {
      id: (this.transactions$.value.length + 1).toString(),
      type: 'send',
      amount: amount,
      date: new Date(),
      recipient: recipient
    };
    this.transactions$.next([...this.transactions$.value, newTransaction]);
  }

  withdraw(amount: number) {
    const newBalance = this.balance$.value - amount;
    this.balance$.next(newBalance);
    const newTransaction: Transaction = {
      id: (this.transactions$.value.length + 1).toString(),
      type: 'withdraw',
      amount: amount,
      date: new Date()
    };
    this.transactions$.next([...this.transactions$.value, newTransaction]);
  }
}