"use client";

import { useState } from "react";
import { Check, Copy, Code2, FileCode } from "lucide-react";

interface CodeDisplayProps {
  html: string;
  css: string;
}

export function CodeDisplay({ html, css }: CodeDisplayProps) {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: "html" | "css") => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
      <div className="bg-zinc-900 rounded-[2rem] overflow-hidden border border-zinc-800 shadow-2xl">
        <div className="flex items-center justify-between px-8 py-4 bg-zinc-800/50 border-b border-zinc-800">
          <div className="flex items-center gap-2 text-zinc-400">
            <FileCode size={18} />
            <span className="text-sm font-bold uppercase tracking-wider">HTML</span>
          </div>
          <button
            onClick={() => copyToClipboard(html, "html")}
            className="flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-white transition-colors group"
          >
            {copied === "html" ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} className="group-hover:scale-110 transition-transform" />}
            {copied === "html" ? "COPIED" : "COPY"}
          </button>
        </div>
        <pre className="p-8 text-zinc-300 font-mono text-sm overflow-auto max-h-[300px] scrollbar-thin scrollbar-thumb-zinc-700">
          <code>{html}</code>
        </pre>
      </div>

      <div className="bg-zinc-900 rounded-[2rem] overflow-hidden border border-zinc-800 shadow-2xl">
        <div className="flex items-center justify-between px-8 py-4 bg-zinc-800/50 border-b border-zinc-800">
          <div className="flex items-center gap-2 text-zinc-400">
            <Code2 size={18} />
            <span className="text-sm font-bold uppercase tracking-wider">CSS</span>
          </div>
          <button
            onClick={() => copyToClipboard(css, "css")}
            className="flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-white transition-colors group"
          >
            {copied === "css" ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} className="group-hover:scale-110 transition-transform" />}
            {copied === "css" ? "COPIED" : "COPY"}
          </button>
        </div>
        <pre className="p-8 text-zinc-300 font-mono text-sm overflow-auto max-h-[300px] scrollbar-thin scrollbar-thumb-zinc-700">
          <code>{css}</code>
        </pre>
      </div>
    </div>
  );
}
