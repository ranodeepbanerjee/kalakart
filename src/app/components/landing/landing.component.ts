import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Product, ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-landing',
  template: `
    <div class="min-h-screen bg-slate-50 flex flex-col relative overflow-hidden">
      <!-- Top Navigation Header -->
      <nav class="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
          <h1 class="text-2xl font-black tracking-tight text-slate-900">Kala<span class="text-indigo-600">Kart</span></h1>
          
          <div class="flex items-center">
            <span class="hidden sm:inline-block bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-indigo-100 mr-4">
              Active Marketplace
            </span>
            
            <!-- Cart Toggle Button -->
            <button (click)="toggleCart()" class="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-xl border border-slate-200 transition transform active:scale-95">
              <svg class="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
              </svg>
              <span class="font-black text-white bg-indigo-600 px-2 py-0.5 rounded-md text-xs shadow-sm">{{ cartService.items.length }}</span>
            </button>

            <!-- Logout Button -->
            <button (click)="logout()" class="text-sm font-semibold text-slate-500 hover:text-red-600 transition ml-4 border-l border-slate-200 pl-4">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <!-- Main Layout Workspace (Full Width) -->
      <main class="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
        
        <!-- Welcome Hero Banner -->
        <div class="bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 rounded-3xl p-8 text-white mb-8 shadow-xl relative overflow-hidden">
          <div class="relative z-10 max-w-xl">
            <span class="bg-indigo-500/20 text-indigo-300 font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full border border-indigo-500/30">Buyer Portal</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold mt-3 leading-tight">Discover Premium Collections</h2>
            <p class="text-slate-300 mt-1.5 text-sm">Click "Buy Now" to automatically add items to your sliding cart drawer.</p>
          </div>
          <div class="absolute -right-12 -bottom-12 w-48 h-48 bg-indigo-600/10 rounded-full blur-3xl"></div>
        </div>

        <div class="mb-6">
          <h3 class="text-xl font-bold text-slate-800">Trending Items</h3>
        </div>

        <!-- Component Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <app-product-card *ngFor="let p of products" [product]="p" (buyNow)="onBuyNow($event)"></app-product-card>
        </div>
      </main>

      <!-- Overlay Backdrop -->
      <div *ngIf="isCartOpen" 
           (click)="closeCart()" 
           class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 transition-opacity">
      </div>

      <!-- Sliding Cart Drawer -->
      <div class="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col"
           [ngClass]="isCartOpen ? 'translate-x-0' : 'translate-x-full'">
        
        <!-- Drawer Header -->
        <div class="border-b border-slate-100 p-6 flex justify-between items-center bg-slate-50">
          <div>
            <h3 class="font-bold text-slate-800 text-lg">My Order Summary</h3>
            <p class="text-xs text-slate-500 mt-0.5">Manage live selections</p>
          </div>
          <button (click)="closeCart()" class="text-slate-400 hover:text-slate-800 bg-white p-2 rounded-lg shadow-sm border border-slate-200 transition transform active:scale-90">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <!-- Scrollable Added Items Container -->
        <div class="flex-grow overflow-y-auto p-6 space-y-4">
          <!-- Empty State Display -->
          <div *ngIf="cartService.items.length === 0" class="text-center py-10 flex flex-col items-center justify-center h-full">
            <div class="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4 text-slate-300 border border-dashed border-slate-200">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
              </svg>
            </div>
            <p class="text-base font-bold text-slate-600">Your cart is empty</p>
            <p class="text-sm text-slate-400 mt-1 px-4">Looks like you haven't added anything to your order yet.</p>
          </div>

          <!-- Populated Cart Item Rows -->
          <div *ngFor="let item of cartService.items; let i = index" class="flex items-center gap-4 p-3 bg-white rounded-xl border border-slate-100 shadow-sm group hover:border-slate-300 transition-all">
            <img [src]="item.imageUrl" [alt]="item.name" class="w-16 h-16 rounded-lg object-cover bg-slate-100 flex-shrink-0">
            <div class="flex-grow min-w-0">
              <h4 class="text-sm font-bold text-slate-800 truncate">{{ item.name }}</h4>
              <p class="text-sm font-black text-indigo-600 mt-0.5">₹{{ item.price | number }}</p>
            </div>
            <button (click)="onRemoveItem(i)" class="text-slate-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition flex-shrink-0" title="Remove item">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
              </svg>
            </button>
          </div>
        </div>

        <!-- Summary Calculations & Confirmation Block -->
        <div class="border-t border-slate-100 p-6 bg-slate-50 space-y-4">
          <div class="space-y-2">
            <div class="flex justify-between text-sm text-slate-500">
              <span>Subtotal</span>
              <span class="font-medium text-slate-700">₹{{ cartService.getTotalPrice() | number }}</span>
            </div>
            <div class="flex justify-between text-sm text-slate-500">
              <span>Handling Fee</span>
              <span class="text-emerald-600 font-bold uppercase tracking-wider text-xs bg-emerald-100 px-2 py-0.5 rounded">Free</span>
            </div>
            <div class="flex justify-between items-baseline pt-4 border-t border-slate-200 mt-2">
              <span class="text-base font-bold text-slate-800">Total</span>
              <span class="text-2xl font-black text-slate-900">₹{{ cartService.getTotalPrice() | number }}</span>
            </div>
          </div>

          <!-- Checkout Call to Action -->
          <button (click)="goToCheckout()" [disabled]="cartService.items.length === 0" 
                  class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 rounded-xl shadow-lg shadow-indigo-600/20 disabled:opacity-40 disabled:shadow-none transition transform active:scale-98 flex items-center justify-center gap-2 text-lg">
            <span>Proceed to Checkout</span>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `
})
export class LandingComponent implements OnInit {
  products: Product[] = [];
  isCartOpen: boolean = false; // Controls the drawer state

  constructor(
    private productService: ProductService, 
    public cartService: CartService, 
    private router: Router,
    private authService: AuthService
  ) {}
  
  ngOnInit() { 
    this.products = this.productService.getProducts(); 
  }

  // When a user clicks Buy Now, add the item and slide the drawer open automatically
  onBuyNow(product: Product) { 
    this.cartService.addToCart(product); 
    this.isCartOpen = true; 
  }

  onRemoveItem(index: number) {
    this.cartService.removeFromCart(index);
  }

  toggleCart() {
    this.isCartOpen = !this.isCartOpen;
  }

  closeCart() {
    this.isCartOpen = false;
  }

  goToCheckout() { 
    this.router.navigate(['/success']); 
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}