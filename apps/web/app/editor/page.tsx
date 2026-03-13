"use client";

import { useState } from "react";
import Editor from "@monaco-editor/react";
import { ChevronLeft, Save, Play, Monitor, Smartphone, Tablet } from "lucide-react";
import Link from "next/link";

export default function EditorPage() {
  const [css, setCss] = useState(`.cl-card {
  background: white;
  border-radius: 24px;
  padding: 32px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1);
  border: 1px solid #f1f5f9;
  max-width: 350px;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.cl-card:hover {
  transform: scale(1.02);
  box-shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.15);
}

.cl-card h3 {
  margin: 0 0 12px 0;
  color: #0f172a;
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.cl-card p {
  color: #64748b;
  margin: 0;
  line-height: 1.6;
  font-size: 1rem;
}`);

  const [html, setHtml] = useState(`<div class="cl-card">
  <h3>Modern Card</h3>
  <p>Crafted with the CSS Forge editor. Edit the code on the left to see instant updates.</p>
</div>`);

  const [viewMode, setViewMode] = useState<"desktop" | "tablet" | "mobile">("desktop");

  return (
    <div className="h-screen flex flex-col bg-zinc-950 text-white overflow-hidden">
      {/* Editor Header */}
      <header className="h-16 border-b border-zinc-800 flex items-center px-6 bg-zinc-900/50 backdrop-blur-xl justify-between shrink-0">
        <div className="flex items-center gap-4">
          <Link 
            href="/" 
            className="p-2 hover:bg-zinc-800 rounded-xl transition-colors text-zinc-400 hover:text-white"
          >
            <ChevronLeft size={20} />
          </Link>
          <div className="h-6 w-px bg-zinc-800" />
          <h1 className="text-sm font-bold tracking-tight text-zinc-300">New Component</h1>
        </div>

        <div className="flex items-center bg-zinc-800/50 rounded-xl p-1 border border-zinc-700/50">
          <button 
            onClick={() => setViewMode("desktop")}
            className={`p-1.5 rounded-lg transition-all ${viewMode === "desktop" ? "bg-zinc-700 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-300"}`}
          >
            <Monitor size={16} />
          </button>
          <button 
            onClick={() => setViewMode("tablet")}
            className={`p-1.5 rounded-lg transition-all ${viewMode === "tablet" ? "bg-zinc-700 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-300"}`}
          >
            <Tablet size={16} />
          </button>
          <button 
            onClick={() => setViewMode("mobile")}
            className={`p-1.5 rounded-lg transition-all ${viewMode === "mobile" ? "bg-zinc-700 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-300"}`}
          >
            <Smartphone size={16} />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-zinc-400 hover:text-white text-sm font-bold transition-colors">
            <Play size={16} />
            Preview
          </button>
          <button className="flex items-center gap-2 px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-brand-500/20">
            <Save size={16} />
            Save Component
          </button>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Code Editors */}
        <div className="w-1/2 flex flex-col border-r border-zinc-800">
          <div className="flex-1 flex flex-col min-h-0">
            <div className="flex items-center justify-between px-6 py-2 bg-zinc-900/30 border-b border-zinc-800 shrink-0">
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">CSS Stylesheet</span>
            </div>
            <div className="flex-1 relative">
              <Editor
                height="100%"
                defaultLanguage="css"
                value={css}
                onChange={(value) => setCss(value || "")}
                theme="vs-dark"
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: "on",
                  roundedSelection: true,
                  scrollBeyondLastLine: false,
                  readOnly: false,
                  cursorStyle: "line",
                  automaticLayout: true,
                  padding: { top: 16, bottom: 16 },
                }}
              />
            </div>
          </div>
          <div className="h-1/3 flex flex-col min-h-0 border-t border-zinc-800">
            <div className="flex items-center justify-between px-6 py-2 bg-zinc-900/30 border-b border-zinc-800 shrink-0">
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">HTML Structure</span>
            </div>
            <div className="flex-1 relative">
              <Editor
                height="100%"
                defaultLanguage="html"
                value={html}
                onChange={(value) => setHtml(value || "")}
                theme="vs-dark"
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: "on",
                  roundedSelection: true,
                  scrollBeyondLastLine: false,
                  readOnly: false,
                  cursorStyle: "line",
                  automaticLayout: true,
                  padding: { top: 16, bottom: 16 },
                }}
              />
            </div>
          </div>
        </div>

        {/* Live Preview */}
        <div className="w-1/2 bg-zinc-950 flex flex-col">
          <div className="flex-1 flex items-center justify-center p-12 overflow-auto">
            <div className={cn(
              "transition-all duration-500 ease-in-out flex items-center justify-center",
              viewMode === "desktop" && "w-full h-full",
              viewMode === "tablet" && "w-[768px] h-[90%] border-x border-zinc-800 bg-zinc-900/20 rounded-[3rem]",
              viewMode === "mobile" && "w-[375px] h-[667px] border border-zinc-800 bg-zinc-900/20 rounded-[3.5rem] shadow-2xl"
            )}>
              <div className="relative w-full h-full flex items-center justify-center">
                <style>{css}</style>
                <div 
                  dangerouslySetInnerHTML={{ __html: html }} 
                  className="animate-in fade-in zoom-in duration-700"
                />
              </div>
            </div>
          </div>
          
          <div className="h-12 border-t border-zinc-800 bg-zinc-900/30 flex items-center justify-center px-6">
            <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em]">
              Real-time Rendering Engine v4.0
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

function cn(...inputs: (string | boolean | undefined)[]) {
  return inputs.filter(Boolean).join(" ");
}
