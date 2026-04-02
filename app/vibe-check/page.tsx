'use client';

import { useState } from 'react';
import { ArrowLeft, Sparkles, Check } from 'lucide-react';
import Link from 'next/link';

const untaggedTransactions = [
  { id: 5, name: 'Amazon', category: 'Shopping', amount: -45.20, date: 'Sep 27' },
  { id: 8, name: 'Starbucks', category: 'Food', amount: -6.50, date: 'Sep 25' },
  { id: 9, name: 'Zara', category: 'Clothing', amount: -89.90, date: 'Sep 22' },
];

const vibes = [
  { label: 'Worth it', color: 'bg-green-100 text-green-700 hover:bg-green-200 border-green-200', emoji: '✨' },
  { label: 'Necessity', color: 'bg-blue-100 text-blue-700 hover:bg-blue-200 border-blue-200', emoji: '🛒' },
  { label: 'Regret', color: 'bg-orange-100 text-orange-700 hover:bg-orange-200 border-orange-200', emoji: '😬' },
];

export default function VibeCheck() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const handleVibeSelect = () => {
    if (currentIndex < untaggedTransactions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsComplete(true);
    }
  };

  if (isComplete) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 animate-in fade-in zoom-in duration-500">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
          <Check className="h-10 w-10" />
        </div>
        <div className="text-center">
          <h2 className="font-serif text-3xl font-semibold text-slate-900">All caught up!</h2>
          <p className="mt-2 text-slate-500 max-w-md">
            You've reflected on your recent spending. Being mindful is the first step to better financial health.
          </p>
        </div>
        <Link 
          href="/"
          className="rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
        >
          Back to Overview
        </Link>
      </div>
    );
  }

  const currentTx = untaggedTransactions[currentIndex];

  return (
    <div className="max-w-xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>
        <div className="flex items-center gap-2 text-sm font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
          <Sparkles className="h-4 w-4" />
          Weekly Reflection
        </div>
      </header>

      <div className="space-y-2 text-center">
        <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">
          Transaction {currentIndex + 1} of {untaggedTransactions.length}
        </p>
        <h1 className="font-serif text-3xl font-semibold text-slate-900">
          How did this purchase feel?
        </h1>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-2xl mb-4">
          🛍️
        </div>
        <h2 className="text-2xl font-semibold text-slate-900">{currentTx.name}</h2>
        <p className="text-slate-500 mt-1">{currentTx.date} • {currentTx.category}</p>
        <div className="mt-6 text-5xl font-serif font-semibold text-slate-900">
          ${Math.abs(currentTx.amount).toFixed(2)}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {vibes.map((vibe) => (
          <button
            key={vibe.label}
            onClick={handleVibeSelect}
            className={`flex flex-col items-center justify-center gap-3 rounded-2xl border p-6 transition-all hover:scale-105 active:scale-95 ${vibe.color}`}
          >
            <span className="text-3xl">{vibe.emoji}</span>
            <span className="font-medium">{vibe.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
