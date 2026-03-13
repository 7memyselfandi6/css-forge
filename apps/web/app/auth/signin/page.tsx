"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Sparkles, Github, Chrome, Loader2 } from "lucide-react";
import Link from "next/link";
import { signInWithGitHub, signInWithGoogle, signInAction } from "@/app/actions/components";

export default function SignInPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    const formData = new FormData(e.currentTarget);
    const result = await signInAction(formData);
    if (result?.error) {
      setError(result.error);
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />

      <Card className="w-full max-w-md border-slate-800 bg-slate-900/50 backdrop-blur-xl rounded-[2.5rem] p-8 space-y-8 relative z-10 shadow-2xl">
        <div className="text-center space-y-3">
          <div className="inline-flex p-3 rounded-2xl bg-teal-500/10 border border-teal-500/20 glow mx-auto">
            <Sparkles className="w-8 h-8 text-teal-400" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Welcome Back</h1>
          <p className="text-slate-500 text-sm font-geist-mono uppercase tracking-widest">Sign in to CSS-Forge</p>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline" 
              className="border-slate-800 bg-slate-950 hover:bg-slate-800 text-slate-200 gap-2 rounded-xl font-bold h-12"
              onClick={() => signInWithGitHub()}
            >
              <Github className="w-4 h-4" />
              GitHub
            </Button>
            <Button 
              variant="outline" 
              className="border-slate-800 bg-slate-950 hover:bg-slate-800 text-slate-200 gap-2 rounded-xl font-bold h-12"
              onClick={() => signInWithGoogle()}
            >
              <Chrome className="w-4 h-4" />
              Google
            </Button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-800" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-slate-900/50 px-2 text-slate-500 font-geist-mono">Or credentials</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-geist-mono text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
              <Input name="email" type="email" required placeholder="name@example.com" className="bg-slate-950 border-slate-800 rounded-xl h-12 px-4" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-geist-mono text-slate-500 uppercase tracking-widest ml-1">Password</label>
              <Input name="password" type="password" required placeholder="••••••••" className="bg-slate-950 border-slate-800 rounded-xl h-12 px-4" />
            </div>
            {error && <p className="text-red-500 text-xs font-geist-mono text-center">{error}</p>}
            <Button variant="primary" type="submit" disabled={isLoading} className="w-full h-12 rounded-xl glow font-bold text-lg">
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Sign In"}
            </Button>
          </form>
        </div>

        <p className="text-center text-sm text-slate-500">
          Don&apos;t have an account?{" "}
          <Link href="/auth/signup" className="text-teal-400 hover:text-teal-300 font-bold transition-colors">
            Forge One
          </Link>
        </p>
      </Card>
    </div>
  );
}
