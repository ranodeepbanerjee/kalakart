import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../services/product.service';

@Component({
  selector: 'app-product-card',
  template: `
    <div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 w-full flex flex-col group">
      <div class="relative aspect-video w-full bg-slate-100 overflow-hidden">
        <img [src]="product.imageUrl" [alt]="product.name" 
             (error)="handleImageError($event)"
             class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
        <div class="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg text-xs font-bold text-slate-800 shadow-sm">
          Active Listing
        </div>
      </div>
      <div class="p-6 flex flex-col flex-grow">
        <h3 class="text-lg font-bold text-slate-800 mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">{{ product.name }}</h3>
        <p class="text-slate-500 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">{{ product.description }}</p>
        <div class="flex justify-between items-center pt-4 border-t border-slate-100 mt-auto">
          <div class="flex flex-col">
            <span class="text-xs text-slate-400 font-semibold uppercase tracking-wider">Price</span>
            <span class="text-2xl font-black text-slate-900">₹{{ product.price | number }}</span>
          </div>
          <button (click)="buyNow.emit(product)" class="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-xl shadow-md shadow-indigo-600/10 transition transform active:scale-95">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  `
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() buyNow = new EventEmitter<Product>();

  handleImageError(event: any) {
    event.target.src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=600&auto=format&fit=crop';
  }
}