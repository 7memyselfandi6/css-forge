"use client";

import { forwardRef, type SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement>;

export const Select = forwardRef<HTMLSelectElement, SelectProps>(({ className, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      "h-11 w-full rounded-2xl border border-slate-700/80 bg-slate-900/60 px-4 text-sm text-slate-200 focus:border-teal-500/60 focus:ring-2 focus:ring-teal-500/30 focus:outline-none transition-all",
      className
    )}
    {...props}
  />
));

Select.displayName = "Select";
