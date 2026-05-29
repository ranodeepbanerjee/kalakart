import { Component } from '@angular/core';
import { ProductService, Product } from '../../services/product.service';

@Component({
  selector: 'app-seller-dashboard',
  template: `
    <div class="min-h-screen bg-slate-50">
      <nav class="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
          <h1 class="text-2xl font-black tracking-tight text-slate-900">Kala<span class="text-indigo-600">Kart</span></h1>
          <span class="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">Seller Control Center</span>
        </div>
      </nav>

      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-24">
            <h3 class="text-lg font-bold text-slate-800 mb-1">List a New Product</h3>
            <p class="text-xs text-slate-500 mb-6">Your listed items populate immediately on the buyer screen.</p>
            
            <div class="space-y-4">
              <div>
                <label class="block text-xs font-semibold text-slate-500 uppercase mb-1">Product Title</label>
                <input #name type="text" placeholder="e.g., Ergonomic Gaming Chair" class="w-full border border-slate-200 px-4 py-2.5 bg-slate-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm">
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-500 uppercase mb-1">Price (INR)</label>
                <input #price type="number" placeholder="₹" class="w-full border border-slate-200 px-4 py-2.5 bg-slate-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm">
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-500 uppercase mb-1">Description</label>
                <textarea #desc rows="3" placeholder="Provide details about specs, condition, or features..." class="w-full border border-slate-200 px-4 py-2.5 bg-slate-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none"></textarea>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-500 uppercase mb-1">Product Image Link</label>
                <input #img type="text" placeholder="https://images.unsplash.com/..." class="w-full border border-slate-200 px-4 py-2.5 bg-slate-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm">
              </div>
              
              <button (click)="onAddProduct(name, price, desc, img)" class="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 rounded-xl shadow-md transition transform active:scale-98 mt-2">
                Publish Listing
              </button>
            </div>
          </div>

          <div class="lg:col-span-2">
            <div class="mb-6">
              <h3 class="text-xl font-bold text-slate-800">Your Active Shop Catalog</h3>
              <p class="text-sm text-slate-500 mt-0.5">Review and manage your real-time live product cards below.</p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div *ngFor="let p of products" class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col group">
                <div class="h-40 bg-slate-100 overflow-hidden relative">
                  <img [src]="p.imageUrl" [alt]="p.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
                  <div class="absolute bottom-2 right-2 bg-slate-900/80 text-white font-black px-2 py-0.5 rounded-lg text-sm">
                    ₹{{ p.price | number }}
                  </div>
                </div>
                <div class="p-4 flex flex-col flex-grow">
                  <h4 class="font-bold text-slate-800 line-clamp-1 mb-1">{{ p.name }}</h4>
                  <p class="text-xs text-slate-500 line-clamp-2 leading-relaxed flex-grow">{{ p.description }}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  `
})
export class SellerDashboardComponent {
  constructor(private productService: ProductService) {}

  get products() {
    return this.productService.getProducts();
  }

  onAddProduct(nameEl: HTMLInputElement, priceEl: HTMLInputElement, descEl: HTMLTextAreaElement, imgEl: HTMLInputElement) {
    const name = nameEl.value.trim();
    const price = priceEl.value;
    const desc = descEl.value.trim();
    const img = imgEl.value.trim();

    if (!name || !price) {
      alert('Please fill out the Product Title and Price.');
      return;
    }

    const newProduct: Product = {
      id: Date.now(),
      name: name,
      price: +price,
      description: desc || 'No description provided.',
      imageUrl: img || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=600&auto=format&fit=crop'
    };

    this.productService.addProduct(newProduct);
    
    // Reset Form Fields cleanly
    nameEl.value = '';
    priceEl.value = '';
    descEl.value = '';
    imgEl.value = '';

    alert('Product Listed Successfully! It is now live in KalaKart.');
  }
}