import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  template: `
    <div class="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex flex-col items-center justify-center p-4">
      <div class="text-center mb-8">
        <h1 class="text-4xl font-extrabold text-white tracking-tight">Kala<span class="text-indigo-400">Kart</span></h1>
        <p class="text-slate-400 mt-2 text-sm">The Ultimate Prototype Marketplace</p>
      </div>

      <div class="bg-white/95 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-full max-w-md border border-slate-200">
        <h2 class="text-xl font-bold text-slate-800 mb-6 text-center">Sign In to Your Account</h2>
        
        <div class="space-y-4">
          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">User ID</label>
            <input #userId type="text" placeholder="buyer, seller, or admin" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 transition">
          </div>
          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Password</label>
            <input #pass type="password" placeholder="••••••••" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 transition">
          </div>
          <button (click)="onLogin(userId.value, pass.value)" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl shadow-lg shadow-indigo-600/20 transition-all transform active:scale-98 mt-2">
            Continue to Marketplace
          </button>
        </div>

        <div *ngIf="error" class="bg-red-50 text-red-600 p-3 rounded-xl text-sm mt-4 border border-red-200 text-center font-medium">
          Invalid credentials! Use <br>
          <code class="bg-red-100 px-1 rounded">buyer/buyer123</code><br>
          <code class="bg-red-100 px-1 rounded">seller/seller123</code><br>
          <code class="bg-red-100 px-1 rounded">admin/admin123</code>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  error = false;
  constructor(private authService: AuthService, private router: Router) {}

  onLogin(userId: string, pass: string) {
    const role = this.authService.login(userId, pass);
    if (role === 'buyer') {
      this.router.navigate(['/shop']);
    } else if (role === 'seller') {
      this.router.navigate(['/seller']);
    } else if (role === 'admin') {
      this.router.navigate(['/admin']);
    } else {
      this.error = true;
    }
  }
}