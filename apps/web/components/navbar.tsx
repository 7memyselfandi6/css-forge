"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "./ui/button";
import { Sparkles, Search, Bell, User, LogOut, ShieldCheck } from "lucide-react";
import { getAuthSession, signOutAction } from "@/app/actions/components";
import Image from "next/image";

import { ThemeSwitcher } from "./ThemeSwitcher";

export default function Navbar() {
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    getAuthSession().then(setSession);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1 rounded-md glow">
            <Sparkles className="w-5 h-5 text-slate-950" />
          </div>
          <span className="text-xl font-bold tracking-tighter text-white group-hover:text-primary transition-colors">
            CSS-FORGE
          </span>
        </Link>
        
        <div className="relative hidden md:block w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search components..." 
            className="w-full bg-slate-900 border border-slate-800 rounded-lg py-1.5 pl-10 pr-4 text-sm text-slate-200 focus:outline-none focus:border-primary/50 transition-colors"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <ThemeSwitcher />
        {session ? (
          <>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5 text-slate-400" />
              <div className="absolute top-2 right-2 w-2 h-2 bg-teal-500 rounded-full glow" />
            </Button>
            <div className="flex items-center gap-3 pl-2">
              <Link href="/profile" className="flex items-center gap-2 group">
                <div className="relative">
                  <Image 
                    src={session.user.image || `https://api.dicebear.com/8.x/notionists/svg?seed=${session.user.name}`} 
                    width={32}
                    height={32}
                    className="w-8 h-8 rounded-full border border-slate-700 group-hover:border-teal-500 transition-colors object-cover" 
                    alt="profile" 
                  />
                  {session.user.role === "ADMIN" && (
                    <div className="absolute -top-1 -right-1 bg-teal-500 p-0.5 rounded-full">
                      <ShieldCheck className="w-2 h-2 text-slate-950" />
                    </div>
                  )}
                </div>
                <div className="hidden lg:block text-left">
                  <p className="text-xs font-bold text-white group-hover:text-teal-400 transition-colors">{session.user.name}</p>
                  <p className="text-[10px] text-slate-500 font-mono uppercase tracking-tighter">{session.user.role || 'USER'}</p>
                </div>
              </Link>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => signOutAction()}
                className="text-slate-500 hover:text-red-400"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-4">
            <Link href="/auth/signin">
              <Button variant="outline" className="gap-2 border-slate-700 hover:bg-slate-800">
                <User className="w-4 h-4" />
                Sign In
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button variant="primary" className="gap-2 glow">
                Start Forging
              </Button>
            </Link>
          </div>
        )}
        <Link href="/studio">
          <Button variant="primary" className="glow">
            Start Forging
          </Button>
        </Link>
      </div>
    </nav>
  );
}
