"use client";

import React, { useState } from "react";
import { 
  Copy, 
  Smartphone, 
  Tablet, 
  Monitor, 
  Trash2,
  CheckCircle2,
  Cpu,
  Braces,
  Code2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { deleteComponent } from "@/app/actions/components";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";

interface ComponentDetailClientProps {
  component: any;
  isAdmin?: boolean;
}

type CodeTab = "tailwind" | "pure-css-html" | "pure-css-styles";

export default function ComponentDetailClient({ component, isAdmin }: ComponentDetailClientProps) {
  const [viewMode, setViewMode] = useState<"mobile" | "tablet" | "desktop">("desktop");
  const [activeCodeTab, setActiveCodeTab] = useState<CodeTab>("tailwind");
  const [isCopied, setIsCopied] = useState(false);
  const router = useRouter();

  const getActiveCode = () => {
    if (activeCodeTab === "tailwind") return component.htmlCode;
    if (activeCodeTab === "pure-css-html") return component.pureHtmlCode || component.htmlCode;
    return component.cssCode;
  };

  const getLanguage = () => {
    if (activeCodeTab === "pure-css-styles") return "css";
    return "html";
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getActiveCode());
    setIsCopied(true);
    toast.success("Code copied to clipboard!");
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this component?")) {
      const res = await deleteComponent(component.id);
      if (res.success) {
        toast.success("Component deleted successfully");
        router.push("/explorer");
      } else {
        toast.error(res.error || "Failed to delete component");
      }
    }
  };

  return (
    <main className="mx-auto max-w-[1600px] p-6 lg:p-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        
        {/* Left Panel: Component Preview */}
        <section className="flex flex-col space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight text-white">Component Detail <span className="text-slate-500 font-normal">(Inspector View)</span></h1>
            {isAdmin && (
              <Button variant="ghost" className="text-red-500 hover:text-red-400 hover:bg-red-500/10" onClick={handleDelete}>
                <Trash2 className="w-4 h-4 mr-2" />
                Admin Delete
              </Button>
            )}
          </div>

          <Card className="relative aspect-square lg:aspect-auto lg:min-h-[750px] border-slate-800 bg-slate-900/40 overflow-hidden rounded-[2.5rem] flex flex-col items-center justify-center p-12">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-linear-to-br from-teal-500/10 to-transparent blur-[120px]" />
            </div>

            {/* Stage Controls */}
            <div className="absolute top-8 left-0 right-0 px-8 flex items-center justify-between z-10">
              <div className="flex items-center gap-1 bg-slate-950/80 backdrop-blur-md p-1 rounded-xl border border-slate-800 shadow-2xl">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setActiveCodeTab("tailwind")}
                  className={cn("h-9 px-4 rounded-lg font-bold text-xs transition-all", activeCodeTab === "tailwind" ? "bg-teal-500/10 text-teal-400 glow" : "text-slate-500")}
                >
                  <Cpu className="w-3.5 h-3.5 mr-2" />
                  TAILWIND
                </Button>
                <div className="w-px h-4 bg-slate-800 mx-1" />
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setActiveCodeTab("pure-css-html")}
                  className={cn("h-9 px-4 rounded-lg font-bold text-xs transition-all", (activeCodeTab === "pure-css-html" || activeCodeTab === "pure-css-styles") ? "bg-teal-500/10 text-teal-400 glow" : "text-slate-500")}
                >
                  <Braces className="w-3.5 h-3.5 mr-2" />
                  PURE CSS
                </Button>
              </div>

              <div className="flex items-center gap-1 bg-slate-950/80 backdrop-blur-md p-1 rounded-xl border border-slate-800 shadow-2xl">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setViewMode("mobile")}
                  className={cn("w-9 h-9 rounded-lg transition-all", viewMode === "mobile" ? "bg-teal-500/10 text-teal-400 glow" : "text-slate-500")}
                >
                  <Smartphone className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setViewMode("tablet")}
                  className={cn("w-9 h-9 rounded-lg transition-all", viewMode === "tablet" ? "bg-teal-500/10 text-teal-400 glow" : "text-slate-500")}
                >
                  <Tablet className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setViewMode("desktop")}
                  className={cn("w-9 h-9 rounded-lg transition-all", viewMode === "desktop" ? "bg-teal-500/10 text-teal-400 glow" : "text-slate-500")}
                >
                  <Monitor className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className={cn(
              "transition-all duration-500 flex items-center justify-center bg-slate-950/20 border border-slate-800/50 rounded-2xl p-8 min-h-[400px]",
              viewMode === "mobile" ? "w-[360px]" : viewMode === "tablet" ? "w-[640px]" : "w-full"
            )}>
              <style dangerouslySetInnerHTML={{ __html: activeCodeTab === "tailwind" ? "" : component.cssCode }} />
              <div 
                className="w-full animate-in fade-in zoom-in duration-700 flex items-center justify-center"
                dangerouslySetInnerHTML={{ __html: activeCodeTab === "tailwind" ? component.htmlCode : (component.pureHtmlCode || component.htmlCode) }}
              />
            </div>
          </Card>
        </section>

        {/* Right Panel: Code & Interaction */}
        <section className="flex flex-col space-y-8">
          <div className="flex items-center justify-between">
             <div className="flex items-center gap-4">
               <div className="p-3 rounded-2xl bg-teal-500/10 border border-teal-500/20">
                 <Code2 className="w-6 h-6 text-teal-400" />
               </div>
               <h2 className="text-2xl font-bold text-white font-geist-mono uppercase tracking-widest">Code Inspector</h2>
             </div>
             
             <div className="flex items-center gap-4">
               <div className="text-right">
                 <p className="text-lg font-bold text-white truncate max-w-[200px]">{component.title}</p>
                 <p className="text-xs text-slate-500 font-mono capitalize">{component.baseClass} v4</p>
               </div>
               <div className="space-y-2">
                 <Button variant="primary" className="w-full h-10 px-6 glow font-bold" onClick={handleCopy}>
                   {isCopied ? <CheckCircle2 className="w-4 h-4" /> : "Copy"}
                 </Button>
               </div>
             </div>
          </div>

          <div className="flex-1 flex flex-col space-y-4">
            <div className="flex items-center justify-between px-2">
               <div className="flex items-center gap-1 bg-slate-900/50 p-1 rounded-lg border border-slate-800">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className={cn("h-7 px-4 text-[10px] font-bold rounded-md transition-all", activeCodeTab === "tailwind" ? "bg-slate-800 text-teal-400" : "text-slate-500")}
                    onClick={() => setActiveCodeTab("tailwind")}
                  >
                    TAILWIND HTML
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className={cn("h-7 px-4 text-[10px] font-bold rounded-md transition-all", activeCodeTab === "pure-css-html" ? "bg-slate-800 text-teal-400" : "text-slate-500")}
                    onClick={() => setActiveCodeTab("pure-css-html")}
                  >
                    PURE HTML
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className={cn("h-7 px-4 text-[10px] font-bold rounded-md transition-all", activeCodeTab === "pure-css-styles" ? "bg-slate-800 text-teal-400" : "text-slate-500")}
                    onClick={() => setActiveCodeTab("pure-css-styles")}
                  >
                    PURE CSS
                  </Button>
               </div>
            </div>

            <Card className="flex-1 min-h-[500px] border-slate-800 bg-slate-950/80 rounded-3xl overflow-hidden shadow-2xl relative group/code">
              <div className="absolute top-6 right-6 z-10 opacity-0 group-hover/code:opacity-100 transition-opacity">
                <Button variant="secondary" size="icon" onClick={handleCopy} className="rounded-xl bg-slate-900 border-slate-800 hover:text-teal-400">
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="h-full overflow-auto scrollbar-thin scrollbar-thumb-slate-800 hover:scrollbar-thumb-teal-500/50 transition-all">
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
            </Card>
          </div>

          <div className="flex items-center justify-between py-6 border-t border-slate-800/50">
            <div className="flex items-center gap-4">
              <Image 
                src={component.author.image || `https://api.dicebear.com/8.x/notionists/svg?seed=${component.author.username}`} 
                alt={component.author.name || "Author"} 
                width={48}
                height={48}
                className="w-12 h-12 rounded-full border border-slate-800 object-cover" 
              />
              <div>
                <p className="font-bold text-white">{component.author.name || component.author.username}</p>
                <p className="text-xs text-slate-500 font-mono">@{component.author.username}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-600 font-mono uppercase tracking-widest">
                Forged {new Date(component.createdAt).toLocaleDateString()}
              </p>
              <div className="flex items-center justify-end gap-1 mt-1">
                <div className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
                <span className="text-[10px] font-mono text-teal-500/60 uppercase">Verified Engine</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
