import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout-success',
  template: `
    <div class="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div class="bg-white border border-slate-200 max-w-md w-full p-8 rounded-3xl shadow-xl text-center">
        <div class="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        
        <h1 class="text-2xl font-black text-slate-800">Order Placed Successfully!</h1>
        <p class="text-slate-500 text-sm mt-2 leading-relaxed">Thank you for your purchase on KalaKart. Since this is a prototype, your order is simulated instantly.</p>
        
        <div class="bg-slate-50 border border-slate-100 rounded-2xl p-4 my-6 text-left">
          <div class="flex justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            <span>Details</span>
            <span>Status</span>
          </div>
          <div class="flex justify-between items-center text-sm font-medium text-slate-700">
            <span>Prototype Payment Gateway</span>
            <span class="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-bold text-xs">Simulated</span>
          </div>
        </div>

        <button (click)="goHome()" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl shadow-lg shadow-indigo-600/10 transition transform active:scale-98">
          Return to Marketplace
        </button>
      </div>
    </div>
  `
})
export class CheckoutSuccessComponent implements OnInit {
  constructor(private cartService: CartService, private router: Router) {}
  ngOnInit() { this.cartService.clearCart(); }
  goHome() { this.router.navigate(['/shop']); }
}