'use client';

import { useState } from 'react';
import { ArrowUpRight, ArrowDownRight, Search, Filter } from 'lucide-react';

const allTransactions = [
  { id: 1, name: 'Sweetgreen', category: 'Food', amount: -18.50, date: 'Today, 12:30 PM', vibe: 'Worth it', vibeColor: 'bg-green-100 text-green-700' },
  { id: 2, name: 'Uber', category: 'Transport', amount: -24.00, date: 'Yesterday', vibe: 'Regret', vibeColor: 'bg-orange-100 text-orange-700' },
  { id: 3, name: 'Salary', category: 'Income', amount: 3200.00, date: 'Oct 1', vibe: null, vibeColor: null, isIncome: true },
  { id: 4, name: 'Spotify', category: 'Subscription', amount: -10.99, date: 'Sep 28', vibe: 'Necessity', vibeColor: 'bg-blue-100 text-blue-700' },
  { id: 5, name: 'Amazon', category: 'Shopping', amount: -45.20, date: 'Sep 27', vibe: null, vibeColor: null },
  { id: 6, name: 'Whole Foods', category: 'Groceries', amount: -112.40, date: 'Sep 26', vibe: 'Necessity', vibeColor: 'bg-blue-100 text-blue-700' },
  { id: 7, name: 'AMC Theatres', category: 'Entertainment', amount: -32.00, date: 'Sep 25', vibe: 'Worth it', vibeColor: 'bg-green-100 text-green-700' },
  { id: 8, name: 'Starbucks', category: 'Food', amount: -6.50, date: 'Sep 25', vibe: null, vibeColor: null },
];

export default function Activity() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTransactions = allTransactions.filter(tx => 
    tx.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tx.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-slate-900">
          Activity
        </h1>
        <p className="mt-2 text-slate-500">Track and categorize your spending.</p>
      </header>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search transactions..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
          />
        </div>
        <button className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
          <Filter className="h-4 w-4" />
          Filter
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div className="divide-y divide-slate-100">
          {filteredTransactions.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="flex items-center gap-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full ${tx.isIncome ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-600'}`}>
                  {tx.isIncome ? <ArrowDownRight className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
                </div>
                <div>
                  <p className="font-medium text-slate-900">{tx.name}</p>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{tx.date}</span>
                    <span>•</span>
                    <span>{tx.category}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className={`font-medium ${tx.isIncome ? 'text-emerald-600' : 'text-slate-900'}`}>
                  {tx.isIncome ? '+' : '-'}${Math.abs(tx.amount).toFixed(2)}
                </span>
                {tx.vibe ? (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${tx.vibeColor}`}>
                    {tx.vibe}
                  </span>
                ) : (
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-medium bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors">
                    + Add Vibe
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
