"use client";

import React, { useEffect, useState } from "react";
import { X, Copy, Monitor, Tablet, Smartphone, Code, Eye, Sparkles, Cpu, Braces } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";

interface ComponentPreviewModalProps {
  component: {
    title: string;
    htmlCode: string;
    pureHtmlCode?: string | null;
    cssCode: string;
    author: {
      name: string | null;
      username: string | null;
      image: string | null;
    };
  };
  isOpen: boolean;
  onClose: () => void;
}

type CodeTab = "tailwind" | "pure-css-html" | "pure-css-styles";

export default function ComponentPreviewModal({ component, isOpen, onClose }: ComponentPreviewModalProps) {
  const [view, setView] = useState<"preview" | "code">("preview");
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [codeTab, setCodeTab] = useState<CodeTab>("tailwind");
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const getActiveCode = () => {
    if (codeTab === "tailwind") return component.htmlCode;
    if (codeTab === "pure-css-html") return component.pureHtmlCode || component.htmlCode;
    return component.cssCode;
  };

  const getLanguage = () => {
    if (codeTab === "pure-css-styles") return "css";
    return "html";
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getActiveCode());
    setIsCopied(true);
    toast.success("Code copied to clipboard!");
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <Card className="relative w-full max-w-6xl h-full max-h-[90vh] border-slate-800 bg-slate-900 shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
        
        {/* Header */}
        <CardHeader className="border-b border-slate-800/50 bg-slate-900/50 px-6 py-4 flex-row items-center justify-between space-y-0">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold text-white truncate max-w-[200px] md:max-w-md">
                {component.title}
              </CardTitle>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-geist-mono uppercase tracking-widest">Forged by</span>
                <span className="text-teal-500/80 font-bold">{component.author.name || component.author.username || "Anonymous"}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 mr-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setView("preview")}
                className={cn("px-4 rounded-lg h-8 font-bold text-xs transition-all", view === "preview" ? "bg-teal-500/10 text-teal-400 glow" : "text-slate-500")}
              >
                <Eye className="w-3.5 h-3.5 mr-2" />
                PREVIEW
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setView("code")}
                className={cn("px-4 rounded-lg h-8 font-bold text-xs transition-all", view === "code" ? "bg-teal-500/10 text-teal-400 glow" : "text-slate-500")}
              >
                <Code className="w-3.5 h-3.5 mr-2" />
                SOURCE
              </Button>
            </div>

            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClose}
              className="rounded-full hover:bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </CardHeader>

        {/* Main Content Area */}
        <div className="flex-1 overflow-hidden flex flex-col">
          <div className="flex-1 flex flex-col bg-slate-950/50">
            {/* Mode Controls */}
            <div className="px-6 py-3 border-b border-slate-800/50 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setCodeTab("tailwind")}
                  className={cn("h-8 px-4 rounded-lg font-bold text-xs transition-all", codeTab === "tailwind" ? "bg-teal-500/10 text-teal-400 glow" : "text-slate-500")}
                >
                  <Cpu className="w-3.5 h-3.5 mr-2" />
                  TAILWIND
                </Button>
                <div className="w-px h-4 bg-slate-800 mx-1" />
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setCodeTab("pure-css-html")}
                  className={cn("h-8 px-4 rounded-lg font-bold text-xs transition-all", (codeTab === "pure-css-html" || codeTab === "pure-css-styles") ? "bg-teal-500/10 text-teal-400 glow" : "text-slate-500")}
                >
                  <Braces className="w-3.5 h-3.5 mr-2" />
                  PURE CSS
                </Button>
              </div>

              {view === "preview" ? (
                <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setViewport("mobile")}
                    className={cn("w-8 h-8 rounded-lg", viewport === "mobile" ? "text-teal-400 bg-teal-500/10" : "text-slate-500")}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setViewport("tablet")}
                    className={cn("w-8 h-8 rounded-lg", viewport === "tablet" ? "text-teal-400 bg-teal-500/10" : "text-slate-500")}
                  >
                    <Tablet className="w-3.5 h-3.5" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setViewport("desktop")}
                    className={cn("w-8 h-8 rounded-lg", viewport === "desktop" ? "text-teal-400 bg-teal-500/10" : "text-slate-500")}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-1 bg-slate-900/50 p-1 rounded-lg border border-slate-800">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className={cn("h-7 px-3 text-[10px] font-bold rounded-md", codeTab === "pure-css-html" ? "bg-slate-800 text-teal-400" : "text-slate-500")}
                    onClick={() => setCodeTab("pure-css-html")}
                    disabled={codeTab === "tailwind"}
                  >
                    HTML
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className={cn("h-7 px-3 text-[10px] font-bold rounded-md", codeTab === "pure-css-styles" ? "bg-slate-800 text-teal-400" : "text-slate-500")}
                    onClick={() => setCodeTab("pure-css-styles")}
                    disabled={codeTab === "tailwind"}
                  >
                    CSS
                  </Button>
                </div>
              )}
            </div>

            {view === "preview" ? (
              /* Preview Stage */
              <div className="flex-1 overflow-auto p-8 flex items-center justify-center relative">
                {/* Stage Background */}
                <div className="absolute inset-0 opacity-20" 
                  style={{ 
                    backgroundImage: "radial-gradient(circle at 2px 2px, #1e293b 1px, transparent 0)", 
                    backgroundSize: "24px 24px" 
                  }} 
                />
                
                <div className={cn(
                  "relative bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl transition-all duration-500 flex items-center justify-center p-12 min-h-[300px]",
                  viewport === "desktop" ? "w-full h-full" : 
                  viewport === "tablet" ? "w-[768px] h-full" : 
                  "w-[375px] h-full"
                )}>
                   <style dangerouslySetInnerHTML={{ __html: codeTab === "tailwind" ? "" : component.cssCode }} />
                   <div 
                    className="w-full h-full flex items-center justify-center overflow-auto animate-in fade-in zoom-in duration-500"
                    dangerouslySetInnerHTML={{ __html: codeTab === "tailwind" ? component.htmlCode : (component.pureHtmlCode || component.htmlCode) }}
                   />
                </div>
              </div>
            ) : (
              <div className="flex-1 overflow-hidden relative bg-slate-950 group/code">
                <div className="absolute top-6 right-6 z-10 opacity-0 group-hover/code:opacity-100 transition-opacity">
                  <Button 
                    variant="primary" 
                    size="sm" 
                    onClick={handleCopy}
                    className="gap-2 px-6 glow"
                  >
                    <Copy className="w-4 h-4" />
                    {isCopied ? "COPIED!" : "COPY CODE"}
                  </Button>
                </div>
                <div className="absolute inset-0 overflow-auto scrollbar-thin scrollbar-thumb-slate-800 hover:scrollbar-thumb-teal-500/50 transition-all">
                  <SyntaxHighlighter
                    language={getLanguage()}
                    style={atomDark}
                    showLineNumbers={true}
                    wrapLines={false}
                    wrapLongLines={false}
                    customStyle={{
                      margin: 0,
                      padding: "2rem",
                      background: "transparent",
                      fontSize: "14px",
                      lineHeight: "1.6",
                      fontFamily: "var(--font-geist-mono)",
                      minWidth: "max-content",
                    }}
                    codeTagProps={{
                      style: {
                        fontFamily: "inherit",
                      }
                    }}
                  >
                    {getActiveCode()}
                  </SyntaxHighlighter>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <CardFooter className="border-t border-slate-800/50 bg-slate-900/50 px-8 py-4 flex items-center justify-between space-y-0">
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2 text-[10px] font-geist-mono text-slate-500 uppercase tracking-widest">
                <div className="w-1.5 h-1.5 rounded-full bg-teal-500 glow" />
                Live Engine Active
             </div>
             <div className="flex items-center gap-2 text-[10px] font-geist-mono text-slate-500 uppercase tracking-widest">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                {codeTab === "tailwind" ? "Tailwind v4.0.0" : "Pure CSS Runtime"}
             </div>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-geist-mono text-slate-600 uppercase tracking-widest">ID: {Math.random().toString(36).substring(7).toUpperCase()}</span>
            <div className="h-4 w-px bg-slate-800" />
            <span className="text-[10px] font-geist-mono text-teal-500/50">SYSTEM_READY // CL-X4</span>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
