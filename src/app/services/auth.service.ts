import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../types';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private user$ = new BehaviorSubject<User | null>(null);

  constructor() { }

  getUser() {
    return this.user$.asObservable();
  }

  login(email: string, pin: string) {
    // Mock login
    if (email && pin) {
      this.user$.next({
        id: '1',
        email: email,
        name: 'John Doe',
        accountNumber: '1234567890'
      });
    }
  }

  signup(email: string, pin: string) {
    // Mock signup
    if (email && pin) {
      this.user$.next({
        id: '1',
        email: email,
        name: 'John Doe',
        accountNumber: '1234567890'
      });
    }
  }

  logout() {
    this.user$.next(null);
  }
}