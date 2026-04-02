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
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center justify-around px-2 py-3">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              'flex flex-col items-center gap-1 p-2 transition-colors',
              isActive ? 'text-teal-600' : 'text-slate-500 hover:text-slate-900'
            )}
          >
            <item.icon className={cn('h-6 w-6', isActive ? 'fill-teal-50' : '')} />
            <span className="text-[10px] font-medium">{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}
