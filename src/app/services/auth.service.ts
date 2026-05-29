import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  isLoggedIn = false;
  role: 'buyer' | 'seller' | 'admin' | null = null;

  login(userId: string, pass: string): 'buyer' | 'seller' | 'admin' | null {
    if (userId === 'admin' && pass === 'admin123') {
      this.isLoggedIn = true;
      this.role = 'admin';
      return 'admin';
    } else if (userId === 'seller' && pass === 'seller123') {
      this.isLoggedIn = true;
      this.role = 'seller';
      return 'seller';
    } else if (userId === 'buyer' && pass === 'buyer123') {
      this.isLoggedIn = true;
      this.role = 'buyer';
      return 'buyer';
    }
    return null;
  }

  logout() {
    this.isLoggedIn = false;
    this.role = null;
  }
}