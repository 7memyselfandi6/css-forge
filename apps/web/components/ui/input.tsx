"use client";

import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "h-11 w-full rounded-2xl border border-slate-700/80 bg-slate-900/60 px-4 text-sm text-slate-200 placeholder:text-slate-500 focus:border-teal-500/60 focus:ring-2 focus:ring-teal-500/30 focus:outline-none transition-all",
      className
    )}
    {...props}
  />
));

Input.displayName = "Input";
