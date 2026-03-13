"use client";

import React, { useState, useEffect } from "react";
import { uploadComponent, getAuthSession } from "@/app/actions/components";
import { useRouter } from "next/navigation";
import { Info, UploadCloud, Monitor, Tablet, Smartphone, Terminal, Loader2, Lock, Code2, Cpu, Braces } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import Editor from "@monaco-editor/react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type EditorTab = "tailwind" | "pure-css-html" | "pure-css-styles";

export default function StudioPage() {
  const router = useRouter();
  const [session, setSession] = useState<any>(null);
  const [isLoadingSession, setIsLoadingSession] = useState(true);
  const [activeTab, setActiveTab] = useState<EditorTab>("tailwind");
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    category: "Cards",
    tags: "",
    tailwindCode: `<div class="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
  <h3 class="text-xl font-bold text-white mb-2">Glassmorphism Card</h3>
  <p class="text-white/60 text-sm leading-relaxed">
    Synthetically forged using Tailwind v4 glass utilities.
  </p>
</div>`,
    pureHtmlCode: `<div class="glass-card">
  <h3 class="card-title">Glassmorphism Card</h3>
  <p class="card-text">
    Synthetically forged using Pure CSS.
  </p>
</div>`,
    cssCode: `.glass-card {
  padding: 2rem;
  border-radius: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
}

.card-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: white;
  margin-bottom: 0.5rem;
}

.card-text {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.875rem;
  line-height: 1.625;
}`
  });

  useEffect(() => {
    getAuthSession().then((s) => {
      setSession(s);
      setIsLoadingSession(false);
    });
  }, []);

  const handleUpload = async () => {
    if (!formData.title || (!formData.tailwindCode && !formData.pureHtmlCode)) {
      toast.error("Title and at least one code version are required!");
      return;
    }
    
    setIsUploading(true);
    const result = await uploadComponent({
      title: formData.title,
      category: formData.category,
      tags: formData.tags,
      htmlCode: formData.tailwindCode,
      pureHtmlCode: formData.pureHtmlCode,
      cssCode: formData.cssCode,
      mode: activeTab === "tailwind" ? "tailwind" : "pure-css"
    });
    setIsUploading(false);

    if (result?.error) {
      toast.error(result.error);
    } else {
      toast.success("Component published successfully!");
      router.push("/explorer");
    }
  };

  if (isLoadingSession) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 text-teal-500 animate-spin" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center">
        <div className="p-4 rounded-full bg-slate-900 border border-slate-800">
          <Lock className="w-12 h-12 text-slate-500" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">Access Denied</h2>
          <p className="text-slate-500 max-w-sm">You must be signed in to access the Creator&apos;s Studio and forge new assets.</p>
        </div>
        <Link href="/auth/signin">
          <Button variant="primary" className="glow px-8 h-12">Sign In to Forge</Button>
        </Link>
      </div>
    );
  }

  const currentCode = activeTab === "tailwind" ? formData.tailwindCode : activeTab === "pure-css-html" ? formData.pureHtmlCode : formData.cssCode;
  const currentLanguage = activeTab === "pure-css-styles" ? "css" : "html";

  return (
    <div className="space-y-8 py-8">
      <header className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-teal-500/20 bg-teal-500/5 text-teal-400 text-xs font-mono">
          <span>04 // CREATOR&apos;S STUDIO</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight text-white">Forge New Assets</h1>
            <p className="text-slate-400 max-w-2xl text-lg leading-relaxed font-geist-mono">
              Professional workspace for high-performance Tailwind v4 and Pure CSS components.
            </p>
          </div>
          
          <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 p-1 rounded-xl shrink-0">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setActiveTab("tailwind")}
              className={cn("rounded-lg px-4 h-9 font-bold transition-all", activeTab === "tailwind" ? "bg-teal-500/10 text-teal-400 glow" : "text-slate-500")}
            >
              <Cpu className="w-4 h-4 mr-2" />
              Tailwind v4
            </Button>
            <div className="w-px h-4 bg-slate-800 mx-1" />
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setActiveTab("pure-css-html")}
              className={cn("rounded-lg px-4 h-9 font-bold transition-all", (activeTab === "pure-css-html" || activeTab === "pure-css-styles") ? "bg-teal-500/10 text-teal-400 glow" : "text-slate-500")}
            >
              <Braces className="w-4 h-4 mr-2" />
              Pure CSS
            </Button>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_450px] gap-8 items-start">
        {/* Left Side: Editor */}
        <div className="space-y-6">
          <Card className="border-slate-800 bg-slate-900/50 overflow-hidden">
            <CardHeader className="border-b border-slate-800 bg-slate-950/50 px-6 py-4 flex-row items-center justify-between space-y-0">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-teal-500/10 border border-teal-500/20">
                    <Code2 className="w-4 h-4 text-teal-400" />
                  </div>
                  <CardTitle className="text-xs font-geist-mono text-slate-400 uppercase tracking-widest">Forge Window</CardTitle>
                </div>
                
                {(activeTab === "pure-css-html" || activeTab === "pure-css-styles") && (
                  <div className="flex items-center gap-1 bg-slate-900/50 p-1 rounded-lg border border-slate-800">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className={cn("h-7 px-3 text-[10px] font-bold rounded-md", activeTab === "pure-css-html" ? "bg-slate-800 text-teal-400" : "text-slate-500")}
                      onClick={() => setActiveTab("pure-css-html")}
                    >
                      HTML
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className={cn("h-7 px-3 text-[10px] font-bold rounded-md", activeTab === "pure-css-styles" ? "bg-slate-800 text-teal-400" : "text-slate-500")}
                      onClick={() => setActiveTab("pure-css-styles")}
                    >
                      CSS
                    </Button>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 text-[10px] text-teal-500 font-mono">
                <Terminal className="w-3 h-3" />
                GEIST_ENGINE_ACTIVE
              </div>
            </CardHeader>
            
            <div className="h-[600px] relative">
              <Editor
                height="100%"
                language={currentLanguage}
                theme="vs-dark"
                value={currentCode}
                onChange={(value) => {
                  if (activeTab === "tailwind") setFormData({ ...formData, tailwindCode: value || "" });
                  else if (activeTab === "pure-css-html") setFormData({ ...formData, pureHtmlCode: value || "" });
                  else setFormData({ ...formData, cssCode: value || "" });
                }}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  fontFamily: 'var(--font-geist-mono)',
                  lineNumbers: 'on',
                  roundedSelection: true,
                  scrollBeyondLastLine: false,
                  readOnly: false,
                  automaticLayout: true,
                  padding: { top: 20, bottom: 20 },
                  folding: true,
                  bracketPairColorization: { enabled: true },
                  autoIndent: 'advanced',
                  formatOnPaste: true,
                  formatOnType: true,
                  cursorBlinking: "smooth",
                  cursorSmoothCaretAnimation: "on",
                  renderWhitespace: "selection",
                  fontLigatures: true,
                }}
              />
            </div>
          </Card>
        </div>

        {/* Right Side: Controls & Preview */}
        <div className="space-y-6 sticky top-24">
          <Card className="border-slate-800 bg-slate-900/50 p-6 space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Asset Metadata</label>
                <Input 
                  placeholder="Component Title" 
                  className="bg-slate-950 border-slate-800 h-12"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <select 
                    className="flex h-12 w-full items-center justify-between rounded-md border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-300 ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option>Cards</option>
                    <option>Buttons</option>
                    <option>Forms</option>
                    <option>Navbars</option>
                  </select>
                </div>
                <Input 
                  placeholder="Tags (comma)" 
                  className="bg-slate-950 border-slate-800"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                />
              </div>
            </div>

            <div className="h-px bg-slate-800" />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Live Output</label>
                <div className="flex gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
                  <Button variant="ghost" size="icon" className="w-7 h-7 rounded-md text-teal-500 bg-teal-500/10"><Smartphone className="w-3.5 h-3.5" /></Button>
                  <Button variant="ghost" size="icon" className="w-7 h-7 rounded-md text-slate-500"><Tablet className="w-3.5 h-3.5" /></Button>
                  <Button variant="ghost" size="icon" className="w-7 h-7 rounded-md text-slate-500"><Monitor className="w-3.5 h-3.5" /></Button>
                </div>
              </div>

              <div className="aspect-square bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-center relative overflow-hidden p-8">
                <div className="absolute inset-0 opacity-10" 
                  style={{ 
                    backgroundImage: "radial-gradient(circle at 2px 2px, #14b8a6 1px, transparent 0)", 
                    backgroundSize: "20px 20px" 
                  }} 
                />
                <style dangerouslySetInnerHTML={{ __html: formData.cssCode }} />
                <div 
                  className="relative w-full flex items-center justify-center animate-in fade-in zoom-in duration-500" 
                  dangerouslySetInnerHTML={{ __html: activeTab === "tailwind" ? formData.tailwindCode : formData.pureHtmlCode }} 
                />
              </div>
            </div>

            <Button 
              variant="primary" 
              size="lg" 
              className="w-full h-14 glow font-bold text-lg gap-3"
              onClick={handleUpload}
              disabled={isUploading}
            >
              {isUploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <UploadCloud className="w-5 h-5" />}
              {isUploading ? "TRANSMITTING..." : "PUBLISH TO FORGE"}
            </Button>
          </Card>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 flex items-start gap-4">
            <div className="p-2 rounded-lg bg-teal-500/10 border border-teal-500/20">
              <Info className="w-4 h-4 text-teal-400" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white">System Protocol</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Assets are validated against the <code className="text-teal-400">Tailwind v4.0.0</code> specification before broadcast.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
