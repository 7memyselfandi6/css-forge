"use client";

import { cn } from "@/lib/utils";

interface ComponentPreviewProps {
  html: string;
  css: string;
  className?: string;
}

export function ComponentPreview({ html, css, className }: ComponentPreviewProps) {
  return (
    <div className={cn(
      "flex-1 p-12 bg-zinc-50 dark:bg-zinc-950/50 border rounded-[2rem] overflow-auto min-h-[500px] flex items-center justify-center relative group/preview transition-all",
      className
    )}>
      <div className="absolute top-6 left-6 flex items-center gap-2 opacity-0 group-hover/preview:opacity-100 transition-opacity">
        <div className="w-2 h-2 rounded-full bg-red-400" />
        <div className="w-2 h-2 rounded-full bg-amber-400" />
        <div className="w-2 h-2 rounded-full bg-emerald-400" />
      </div>
      <style>{css}</style>
      <div 
        dangerouslySetInnerHTML={{ __html: html }} 
        className="animate-in fade-in zoom-in duration-500"
      />
    </div>
  );
}
