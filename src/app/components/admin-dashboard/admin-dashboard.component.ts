import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-dashboard',
  template: `
    <div class="min-h-screen bg-slate-950 text-slate-300 font-sans">
      <nav class="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white font-black">K</div>
            <h1 class="text-xl font-bold text-white tracking-tight">KalaKart <span class="text-indigo-400 font-normal">Admin Console</span></h1>
          </div>
          <button (click)="logout()" class="text-sm font-medium text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg transition">
            Terminate Session
          </button>
        </div>
      </nav>

      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div class="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg">
            <p class="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Total Revenue</p>
            <p class="text-3xl font-black text-white">₹24,85,000</p>
            <p class="text-xs text-emerald-400 mt-2">↑ 12% from last month</p>
          </div>
          <div class="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg">
            <p class="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Active Orders</p>
            <p class="text-3xl font-black text-white">142</p>
            <p class="text-xs text-slate-400 mt-2">38 pending fulfillment</p>
          </div>
          <div class="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg">
            <p class="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Active Sellers</p>
            <p class="text-3xl font-black text-white">47</p>
            <p class="text-xs text-emerald-400 mt-2">↑ 3 new today</p>
          </div>
          <div class="bg-indigo-600 border border-indigo-500 p-5 rounded-2xl shadow-lg shadow-indigo-900/50">
            <p class="text-xs text-indigo-200 uppercase tracking-wider font-bold mb-1">Open Disputes</p>
            <p class="text-3xl font-black text-white">4</p>
            <p class="text-xs text-indigo-200 mt-2">Requires immediate action</p>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div class="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl shadow-lg overflow-hidden flex flex-col">
            <div class="p-6 border-b border-slate-800 flex justify-between items-center">
              <h3 class="text-lg font-bold text-white">Global Order Tracker</h3>
              <button class="text-xs text-indigo-400 hover:text-indigo-300 font-semibold">View All Export</button>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-sm whitespace-nowrap">
                <thead class="bg-slate-950/50 text-slate-400">
                  <tr>
                    <th class="px-6 py-4 font-semibold">Order ID</th>
                    <th class="px-6 py-4 font-semibold">Customer</th>
                    <th class="px-6 py-4 font-semibold">Amount</th>
                    <th class="px-6 py-4 font-semibold">Payment</th>
                    <th class="px-6 py-4 font-semibold">Fulfillment</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-800/50">
                  <tr *ngFor="let order of recentOrders" class="hover:bg-slate-800/50 transition">
                    <td class="px-6 py-4 font-mono text-indigo-300">{{ order.id }}</td>
                    <td class="px-6 py-4 font-medium text-slate-200">{{ order.customer }}</td>
                    <td class="px-6 py-4">₹{{ order.amount | number }}</td>
                    <td class="px-6 py-4">
                      <span class="px-2.5 py-1 rounded-full text-xs font-bold" 
                            [ngClass]="{'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20': order.payment === 'Paid', 'bg-amber-500/10 text-amber-400 border border-amber-500/20': order.payment === 'Pending'}">
                        {{ order.payment }}
                      </span>
                    </td>
                    <td class="px-6 py-4">
                      <span class="px-2.5 py-1 rounded-full text-xs font-bold"
                            [ngClass]="{'bg-blue-500/10 text-blue-400 border border-blue-500/20': order.status === 'Shipped', 'bg-slate-700 text-slate-300 border border-slate-600': order.status === 'Processing'}">
                        {{ order.status }}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="bg-slate-900 border border-slate-800 rounded-2xl shadow-lg flex flex-col">
            <div class="p-6 border-b border-slate-800">
              <h3 class="text-lg font-bold text-white">Active Grievances</h3>
              <p class="text-xs text-slate-500 mt-1">Buyer/Seller dispute tickets</p>
            </div>
            <div class="p-6 space-y-4 overflow-y-auto">
              
              <div *ngFor="let ticket of tickets" class="bg-slate-950 border border-slate-800 p-4 rounded-xl relative overflow-hidden group">
                <div class="absolute left-0 top-0 bottom-0 w-1" [ngClass]="{'bg-red-500': ticket.priority === 'High', 'bg-amber-500': ticket.priority === 'Medium'}"></div>
                
                <div class="flex justify-between items-start mb-2">
                  <span class="font-mono text-xs text-slate-500">{{ ticket.id }}</span>
                  <span class="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded"
                        [ngClass]="{'bg-red-500/10 text-red-400': ticket.priority === 'High', 'bg-amber-500/10 text-amber-400': ticket.priority === 'Medium'}">
                    {{ ticket.priority }} Priority
                  </span>
                </div>
                <h4 class="text-sm font-bold text-slate-200 mb-1">{{ ticket.issue }}</h4>
                <p class="text-xs text-slate-400">Raised by: {{ ticket.user }}</p>
                <button class="mt-3 w-full bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold py-2 rounded-lg transition opacity-0 group-hover:opacity-100">
                  Review Case
                </button>
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  `
})
export class AdminDashboardComponent {
  
  // Dummy Data for the UI
  recentOrders = [
    { id: '#ORD-7732', customer: 'Rahul Sharma', amount: 85000, payment: 'Paid', status: 'Processing' },
    { id: '#ORD-7731', customer: 'Priya Desai', amount: 4500, payment: 'Paid', status: 'Shipped' },
    { id: '#ORD-7730', customer: 'Amit Kumar', amount: 35000, payment: 'Pending', status: 'Processing' },
    { id: '#ORD-7729', customer: 'Sneha Patil', amount: 2500, payment: 'Paid', status: 'Shipped' },
    { id: '#ORD-7728', customer: 'Vikram Singh', amount: 75000, payment: 'Paid', status: 'Shipped' },
  ];

  tickets = [
    { id: 'TKT-901', priority: 'High', issue: 'Seller refused return on damaged drone.', user: 'Buyer (Ravi)' },
    { id: 'TKT-902', priority: 'Medium', issue: 'Payout delayed for order #ORD-7650.', user: 'Seller (TechHub)' },
    { id: 'TKT-903', priority: 'High', issue: 'Suspected fraudulent transaction.', user: 'System Flag' },
  ];

  constructor(private authService: AuthService, private router: Router) {}

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}