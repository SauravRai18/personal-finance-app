'use client';

import { Plus } from 'lucide-react';

export default function Goals() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl md:text-4xl font-semibold text-slate-900">
            Goals
          </h1>
          <p className="mt-2 text-slate-500">What are you saving for?</p>
        </div>
        <button className="flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">New Goal</span>
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Goal 1 */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-100 text-3xl">
                🏖️
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-slate-900">Bali Trip</h3>
                <p className="text-sm text-slate-500">Target: Dec 2026</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium text-slate-900">$1,200 saved</span>
              <span className="text-slate-500">of $2,000</span>
            </div>
            <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full bg-teal-500 rounded-full transition-all duration-1000" style={{ width: '60%' }} />
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
            <p className="text-sm text-slate-500">
              <span className="font-medium text-slate-900">$200</span> / month needed
            </p>
            <button className="text-sm font-medium text-teal-600 hover:text-teal-700">
              Add funds
            </button>
          </div>
        </div>

        {/* Goal 2 */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
                🛡️
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-slate-900">Emergency Fund</h3>
                <p className="text-sm text-slate-500">Target: No strict date</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium text-slate-900">$4,500 saved</span>
              <span className="text-slate-500">of $10,000</span>
            </div>
            <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full transition-all duration-1000" style={{ width: '45%' }} />
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
            <p className="text-sm text-slate-500">
              <span className="font-medium text-slate-900">$500</span> / month auto-transfer
            </p>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
              Edit
            </button>
          </div>
        </div>

        {/* Create New Goal Card */}
        <button className="flex flex-col items-center justify-center gap-4 rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-6 md:p-8 hover:bg-slate-50 hover:border-slate-300 transition-all min-h-[280px]">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm text-slate-400">
            <Plus className="h-6 w-6" />
          </div>
          <div className="text-center">
            <h3 className="font-medium text-slate-900">Create a new goal</h3>
            <p className="text-sm text-slate-500 mt-1">Car, house, wedding...</p>
          </div>
        </button>
      </div>
    </div>
  );
}
