import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    { 
      id: 1, 
      name: 'Moto Book 60 Pro (Intel Core Ultra 5)', 
      price: 85000, 
      description: 'High-performance ultra-thin laptop featuring a gorgeous 14-inch OLED display. The ultimate setup for writing Angular code or local server testing.', 
      imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=600&auto=format&fit=crop' 
    },
    { 
      id: 2, 
      name: 'Arsenal Player-Version Home Jersey', 
      price: 4500, 
      description: 'Authentic match-day slim-fit kit featuring heat-pressed crests and advanced breathable moisture-wicking technology.', 
      imageUrl: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=600&auto=format&fit=crop' 
    },
    { 
      id: 3, 
      name: 'DaVinci Resolve Speed Editor Console', 
      price: 35000, 
      description: 'Professional hardware control panel designed for cinematic color grading and lightning-fast cutting for high-quality reels and shorts.', 
      imageUrl: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=600&auto=format&fit=crop' 
    },
    { 
      id: 4, 
      name: 'Real Madrid 24/25 Away Jersey (Player Edition)', 
      price: 4500, 
      description: 'Premium lightweight performance fabric identical to what the players wear on the pitch. Perfect for weekend turf matches.', 
      imageUrl: 'https://images.unsplash.com/photo-1608245449230-4ac19066d2d0?q=80&w=600&auto=format&fit=crop' 
    },
    { 
      id: 5, 
      name: 'DJI Mini 3 Pro Drone', 
      price: 75000, 
      description: 'Compact, lightweight drone capable of shooting true vertical 4K video. Perfect for capturing breathtaking travel cinematic shots at Devkund or similar treks.', 
      imageUrl: 'https://images.unsplash.com/photo-1579829366248-204fe8413f31?q=80&w=600&auto=format&fit=crop' 
    },
    { 
      id: 6, 
      name: 'TVS Apache RTR 160 4V Scale Model', 
      price: 2500, 
      description: 'Highly detailed 1:12 die-cast scale model featuring realistic suspension, dual-channel ABS replica details, and aggressive naked streetfighter styling.', 
      imageUrl: 'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?q=80&w=600&auto=format&fit=crop' 
    },
    { 
      id: 7, 
      name: 'Keychron K2 Mechanical Keyboard', 
      price: 8500, 
      description: 'Wireless mechanical keyboard with tactile brown switches, providing satisfying feedback for long development sessions and migrating UI components.', 
      imageUrl: 'https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=600&auto=format&fit=crop' 
    },
    { 
      id: 8, 
      name: 'Sony WH-1000XM5 Wireless Headphones', 
      price: 29990, 
      description: 'Industry-leading noise cancellation to block out office distractions, featuring crystal clear audio and 30-hour battery life.', 
      imageUrl: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=600&auto=format&fit=crop' 
    },
    { 
      id: 9, 
      name: 'Heavy-Duty 50L Trekking Backpack', 
      price: 3200, 
      description: 'Ergonomic multi-day hiking pack equipped with a rain cover, dedicated sleeping bag compartment, and robust hip belt for mountain trails.', 
      imageUrl: 'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=600&auto=format&fit=crop' 
    }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  addProduct(product: Product) {
    this.products.unshift(product); // Adds new items to the top of the store
  }
}