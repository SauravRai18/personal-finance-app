import { ArrowUpRight, ArrowDownRight, Plus, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl md:text-4xl font-semibold text-slate-900">
            Good morning, Jane
          </h1>
          <p className="mt-2 text-slate-500">Here's how your money is flowing this week.</p>
        </div>
        <button className="hidden md:flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors">
          <Plus className="h-4 w-4" />
          Add Transaction
        </button>
      </header>

      {/* Safe to Spend Card */}
      <section className="relative overflow-hidden rounded-3xl bg-teal-600 p-6 md:p-8 text-white shadow-lg shadow-teal-900/10">
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-teal-100 font-medium mb-1">Safe to spend this week</p>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl md:text-6xl font-serif font-semibold">$420</span>
              <span className="text-teal-200">.50</span>
            </div>
            <p className="mt-4 text-sm text-teal-100 max-w-sm">
              You've already set aside money for rent and bills. This is yours to enjoy guilt-free.
            </p>
          </div>
          
          <div className="flex flex-col gap-3 min-w-[200px]">
            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-teal-100">Weekly Budget</span>
                <span className="font-medium">$600</span>
              </div>
              <div className="h-2 w-full rounded-full bg-black/20 overflow-hidden">
                <div className="h-full bg-white rounded-full" style={{ width: '30%' }} />
              </div>
              <p className="text-xs text-teal-200 mt-2 text-right">30% spent</p>
            </div>
          </div>
        </div>
        
        {/* Decorative background elements */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal-500/50 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-teal-700/50 blur-3xl" />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <section className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold text-slate-900">Recent Activity</h2>
            <Link href="/activity" className="text-sm font-medium text-teal-600 hover:text-teal-700">
              View all
            </Link>
          </div>
          
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
            <div className="divide-y divide-slate-100">
              {[
                { name: 'Sweetgreen', category: 'Food', amount: -18.50, date: 'Today, 12:30 PM', vibe: 'Worth it', vibeColor: 'bg-green-100 text-green-700' },
                { name: 'Uber', category: 'Transport', amount: -24.00, date: 'Yesterday', vibe: 'Regret', vibeColor: 'bg-orange-100 text-orange-700' },
                { name: 'Salary', category: 'Income', amount: 3200.00, date: 'Oct 1', vibe: null, vibeColor: null, isIncome: true },
                { name: 'Spotify', category: 'Subscription', amount: -10.99, date: 'Sep 28', vibe: 'Necessity', vibeColor: 'bg-blue-100 text-blue-700' },
              ].map((tx, i) => (
                <div key={i} className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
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
                    {tx.vibe && (
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${tx.vibeColor}`}>
                        {tx.vibe}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Goals & Vibe Check */}
        <div className="space-y-8">
          {/* Vibe Check CTA */}
          <section className="rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100 p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-medium text-indigo-900 mb-1">Weekly Vibe Check</h3>
                <p className="text-sm text-indigo-700/80 mb-4">
                  You have 3 untagged transactions. Take 2 mins to reflect on your spending.
                </p>
                <Link 
                  href="/vibe-check"
                  className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
                >
                  Start Reflection
                </Link>
              </div>
            </div>
          </section>

          {/* Goals */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-semibold text-slate-900">Active Goals</h2>
            </div>
            
            <div className="space-y-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🏖️</span>
                    <span className="font-medium text-slate-900">Bali Trip</span>
                  </div>
                  <span className="text-sm font-medium text-slate-900">$1,200 / $2,000</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-teal-500 rounded-full" style={{ width: '60%' }} />
                </div>
                <p className="text-xs text-slate-500 mt-2">On track to reach goal by Dec 15</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🛡️</span>
                    <span className="font-medium text-slate-900">Emergency Fund</span>
                  </div>
                  <span className="text-sm font-medium text-slate-900">$4,500 / $10,000</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: '45%' }} />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
