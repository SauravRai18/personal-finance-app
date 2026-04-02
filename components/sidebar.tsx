'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, CreditCard, Target, Sparkles, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Overview', href: '/', icon: Home },
  { name: 'Activity', href: '/activity', icon: CreditCard },
  { name: 'Goals', href: '/goals', icon: Target },
  { name: 'Vibe Check', href: '/vibe-check', icon: Sparkles },
  { name: 'Case Study', href: '/case-study', icon: BookOpen },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col p-6">
      <div className="mb-10 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white font-serif font-bold text-xl">
          P
        </div>
        <span className="font-serif text-2xl font-semibold tracking-tight text-slate-900">Pace</span>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-teal-50 text-teal-900'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              )}
            >
              <item.icon className={cn('h-5 w-5', isActive ? 'text-teal-600' : 'text-slate-400')} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-6">
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-4">
          <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-medium">
            JD
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-slate-900">Jane Doe</span>
            <span className="text-xs text-slate-500">jane@example.com</span>
          </div>
        </div>
      </div>
    </div>
  );
}
