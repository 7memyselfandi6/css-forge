"use client";

import React from "react";
import { Plus, ArrowUp, Layout, ShieldCheck } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

interface ProfileClientProps {
  user: any;
  isAdmin?: boolean;
}

export default function ProfileClient({ user, isAdmin }: ProfileClientProps) {
  const components = user.components || [];

  return (
    <div className="space-y-12 py-8">
      {/* Profile Header */}
      <header className="relative overflow-hidden rounded-[2.5rem] border border-slate-800 bg-slate-900/50 p-10 flex flex-col items-center text-center space-y-6">
        <div className="absolute inset-0 bg-gradient-to-b from-teal-500/5 to-transparent pointer-events-none" />
        
        <div className="relative">
          <div className="w-24 h-24 rounded-full border-2 border-teal-500/50 p-1 glow overflow-hidden">
            <Image 
              src={user.image || `https://api.dicebear.com/8.x/notionists/svg?seed=${user.name || 'user'}`} 
              alt={user.name || 'User'} 
              width={96}
              height={96}
              className="w-full h-full rounded-full bg-slate-800 object-cover"
            />
          </div>
          {isAdmin && (
            <div className="absolute -bottom-2 -right-2 bg-teal-500 p-1.5 rounded-full shadow-lg">
              <ShieldCheck className="w-4 h-4 text-slate-950" />
            </div>
          )}
        </div>

        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-white tracking-tight">{user.name || user.username}</h1>
          <p className="text-slate-500 font-geist-mono text-sm uppercase tracking-[0.2em]">
            {isAdmin ? "Forge Administrator" : "Senior UI Smith"}
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-950/50 p-1 rounded-xl border border-slate-800">
          <Button variant="primary" size="sm" className="rounded-lg font-bold glow">Creations</Button>
          <Button variant="ghost" size="sm" className="rounded-lg text-slate-500 hover:text-white transition-colors">Collections</Button>
          {isAdmin && (
            <Button variant="ghost" size="sm" className="rounded-lg text-teal-500/50 hover:text-teal-400 transition-colors">Admin Panel</Button>
          )}
        </div>
      </header>

      {/* Creations Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Layout className="w-5 h-5 text-teal-500" />
            Forged Assets
          </h2>
          <Link href="/studio">
            <Button variant="outline" size="sm" className="gap-2 border-slate-800">
              <Plus className="w-4 h-4" /> Forge New
            </Button>
          </Link>
        </div>

        {components.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {components.map((component: any) => (
              <Card key={component.id} className="group border-slate-800 bg-slate-900/50 hover:border-teal-500/50 transition-all duration-300">
                <CardHeader className="border-b border-slate-800/50">
                  <div className="flex items-center justify-between gap-4">
                    <CardTitle className="text-lg font-bold text-white truncate group-hover:text-teal-400 transition-colors">
                      {component.title}
                    </CardTitle>
                    <div className="flex items-center gap-1.5 text-sm text-teal-500 font-mono">
                      <ArrowUp className="w-4 h-4" />
                      {Math.floor(Math.random() * 50)}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="p-0 aspect-video bg-slate-950/50 flex items-center justify-center border-b border-slate-800/50 relative overflow-hidden">
                  <div className="relative w-full h-full flex items-center justify-center p-6 overflow-hidden">
                    <div 
                      className="scale-[0.5] origin-center"
                      dangerouslySetInnerHTML={{ __html: component.htmlCode }}
                    />
                  </div>
                </CardContent>

                <CardFooter className="px-6 py-4 border-t border-slate-800/50 bg-slate-950/30 flex justify-between items-center">
                  <span className="text-[10px] font-geist-mono text-slate-500 uppercase">{component.baseClass}</span>
                  <Link href={`/components/${component.id}`}>
                    <Button variant="ghost" size="sm" className="text-xs text-teal-400 hover:text-teal-300 font-bold uppercase tracking-widest">
                      Inspect
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="h-64 flex flex-col items-center justify-center border border-dashed border-slate-800 rounded-3xl space-y-4">
            <p className="text-slate-500 font-geist-mono uppercase tracking-widest text-sm">No assets forged yet</p>
            <Link href="/studio">
              <Button variant="primary" className="glow">Forge Your First Asset</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
