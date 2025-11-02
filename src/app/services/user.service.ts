import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../types';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private user$ = new BehaviorSubject<User | null>(null);

  constructor() {
    this.user$.next({
      id: '1',
      email: 'test@test.com',
      name: 'John Doe',
      accountNumber: '1234567890'
    });
  }

  getUser() {
    return this.user$.asObservable();
  }

  updateUser(user: User) {
    this.user$.next(user);
  }
}