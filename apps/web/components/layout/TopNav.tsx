"use client";

import Link from "next/link";
import { Search, Bell, UserCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface TopNavProps {
  className?: string;
  showSearch?: boolean;
}

export function TopNav({ className, showSearch = true }: TopNavProps) {
  return (
    <div
      className={cn(
        "sticky top-0 z-50 w-full border-b border-slate-800/70 bg-slate-950/70 backdrop-blur-xl",
        className
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/20 text-teal-300 shadow-[0_0_20px_rgba(20,184,166,0.35)]">
            ≋
          </span>
          <div>
            <p className="text-sm font-semibold tracking-[0.3em] text-slate-400 uppercase">CSS-Forge</p>
            <p className="text-xs text-slate-500">Blueprint Components</p>
          </div>
        </Link>

        {showSearch && (
          <div className="relative hidden flex-1 md:block">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              placeholder="Search for components (e.g., animated navbar)"
              className="h-11 w-full rounded-2xl border border-slate-800/80 bg-slate-900/60 pl-11 pr-4 text-sm text-slate-200 placeholder:text-slate-500 focus:border-teal-500/60 focus:ring-2 focus:ring-teal-500/30 focus:outline-none"
            />
          </div>
        )}

        <div className="ml-auto flex items-center gap-3">
          <button className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-800/80 bg-slate-900/50 text-slate-400 hover:text-teal-300 hover:border-teal-500/50 transition-all">
            <Bell className="h-4 w-4" />
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-800/80 bg-slate-900/50 text-slate-400 hover:text-teal-300 hover:border-teal-500/50 transition-all">
            <UserCircle className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
