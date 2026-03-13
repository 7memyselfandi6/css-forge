"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Home, Layout, MousePointer2, FormInput, Layers, Settings, HelpCircle, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  { icon: Home, label: 'Home', href: '/', exact: true },
  { icon: Layout, label: 'Explorer', href: '/explorer', exact: true },
  { icon: MousePointer2, label: 'Buttons', href: '/explorer?category=buttons', category: 'buttons' },
  { icon: FormInput, label: 'Forms', href: '/explorer?category=forms', category: 'forms' },
  { icon: Layers, label: 'Cards', href: '/explorer?category=cards', category: 'cards' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get('category');

  return (
    <aside className="fixed left-0 top-16 w-64 h-[calc(100vh-64px)] border-r border-slate-800 bg-slate-950/50 backdrop-blur-xl p-4 hidden lg:flex flex-col justify-between z-40">
      <div className="space-y-6">
        <div>
          <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4">
            Library
          </p>
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const isActive = item.category 
                ? currentCategory === item.category
                : item.exact 
                  ? (pathname === item.href && !currentCategory) 
                  : (pathname.startsWith(item.href) && !currentCategory);

              return (
                <Link 
                  key={item.label} 
                  href={item.href}
                  className={cn(
                    "flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 group",
                    isActive 
                      ? "bg-teal-500/10 text-teal-400 glow" 
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className={cn(
                      "w-4 h-4 transition-transform duration-300",
                      isActive ? "scale-110" : "group-hover:scale-110"
                    )} />
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                  {isActive && <ChevronRight className="w-3 h-3 animate-in fade-in slide-in-from-left-2 duration-300" />}
                </Link>
              );
            })}
          </nav>
        </div>

        <div>
          <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4">
            Personal
          </p>
          <nav className="space-y-1">
            <Link 
              href="/profile" 
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-900 transition-all group",
                pathname === '/profile' && "bg-teal-500/10 text-teal-400 glow"
              )}
            >
              <Layout className="w-4 h-4" />
              <span className="text-sm font-medium">Vault</span>
            </Link>
          </nav>
        </div>
      </div>

      <div className="space-y-1 border-t border-slate-800 pt-6">
        <Link 
          href="/settings" 
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-900 transition-all group",
            pathname === '/settings' && "bg-teal-500/10 text-teal-400 glow"
          )}
        >
          <Settings className="w-4 h-4 group-hover:rotate-45 transition-transform duration-500" />
          <span className="text-sm font-medium">Settings</span>
        </Link>
        <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-900 transition-all group">
          <HelpCircle className="w-4 h-4" />
          <span className="text-sm font-medium">Support</span>
        </Link>
      </div>
    </aside>
  );
}
