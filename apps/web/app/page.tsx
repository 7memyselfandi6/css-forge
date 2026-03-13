import type { Metadata } from "next";
import Link from "next/link";
import { 
  Sparkles, 
  Search, 
  Layout, 
  SquareCode, 
  FolderHeart, 
  Palette,
  ArrowRight,
  Copy,
  ThumbsUp,
  Plus
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "CSS-Forge | The Developer's Marketplace",
};

const SECTIONS = [
  {
    id: "explorer",
    title: "Explorer Gallery",
    description: "A comprehensive gallery page displaying a wide variety of Tailwind CSS v4 components.",
    icon: Layout,
    href: "/explorer",
    color: "teal-500",
  },
  {
    id: "detail",
    title: "Component Detail",
    description: "A detailed page dedicated to a single component. Enlarged preview, usage instructions, and code snippets.",
    icon: SquareCode,
    href: "/components/glass-card",
    color: "teal-400",
  },
  {
    id: "collections",
    title: "Your Collections",
    description: "A personalized page where users can view and manage their saved or curated collections of components.",
    icon: FolderHeart,
    href: "/profile",
    color: "teal-500",
  },
  {
    id: "studio",
    title: "Creator's Studio",
    description: "A workspace page intended for creators to build, edit, and publish new components.",
    icon: Palette,
    href: "/studio",
    color: "teal-400",
  },
];

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto space-y-24 py-12">
      {/* Hero Section - Inspired by image_10.png Top Left */}
      <section className="relative overflow-hidden rounded-[2.5rem] border border-slate-800 bg-slate-900/50 p-12 md:p-24 text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-transparent pointer-events-none" />
        
        <div className="relative z-10 space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-500/20 bg-teal-500/5 text-teal-400 text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            <span>Tailwind v4 Components are here</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white">
            CSS-Forge: <span className="text-teal-500">≋</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-xl text-slate-400 leading-relaxed font-geist-mono">
            The Developer&apos;s Marketplace for Tailwind A cohesive design <br className="hidden md:block" />
            language system <span className="text-white font-bold">Tailwind v4 Components</span>
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-8">
            <Link href="/explorer">
              <Button variant="primary" size="lg" className="h-14 px-8 text-lg gap-2 glow">
                Start Exploring
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/studio">
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg border-slate-700 hover:bg-slate-800">
                Open Studio
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Blueprint Content Sections - image_10.png Bottom Row */}
      <section className="space-y-12">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight text-white">Application Sections</h2>
          <div className="h-px flex-1 bg-slate-800 mx-8 hidden md:block" />
          <p className="text-slate-500 font-geist-mono text-sm uppercase tracking-widest">Blueprint View</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SECTIONS.map((section, idx) => (
            <Link key={section.id} href={section.href} className="group">
              <Card className="h-full border-slate-800 bg-slate-900/50 hover:border-teal-500/50 hover:bg-slate-900 transition-all duration-300 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 text-slate-800 font-bold text-4xl select-none group-hover:text-teal-500/10 transition-colors">
                  0{idx + 1}
                </div>
                
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl bg-${section.color}/10 flex items-center justify-center mb-4 border border-${section.color}/20 group-hover:glow group-hover:bg-${section.color}/20 transition-all`}>
                    <section.icon className={`w-6 h-6 text-${section.color}`} />
                  </div>
                  <CardTitle className="text-xl font-bold text-white group-hover:text-teal-400 transition-colors">
                    {section.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {section.description}
                  </p>
                </CardContent>
                
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-teal-500/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Design Tokens - Inspired by image_10.png Top Right */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 rounded-[2.5rem] border border-slate-800 bg-slate-900/30 p-12 space-y-8">
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <Search className="w-6 h-6 text-teal-500" />
            Design Tokens & Principles
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="space-y-3">
              <p className="text-xs text-slate-500 uppercase tracking-widest font-geist-mono">Colors</p>
              <div className="flex gap-2">
                <div className="w-8 h-8 rounded bg-slate-900 border border-slate-800" title="Slate-900" />
                <div className="w-8 h-8 rounded bg-slate-950 border border-slate-800" title="Slate-950" />
                <div className="w-8 h-8 rounded bg-teal-500 shadow-[0_0_10px_rgba(20,184,166,0.5)]" title="Teal-500" />
                <div className="w-8 h-8 rounded bg-teal-400" title="Teal-400" />
              </div>
            </div>
            
            <div className="space-y-3">
              <p className="text-xs text-slate-500 uppercase tracking-widest font-geist-mono">Typeface</p>
              <p className="text-lg font-geist-mono text-white">Geist Mono</p>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-slate-500 uppercase tracking-widest font-geist-mono">Edges</p>
              <p className="text-lg text-white">Geometric</p>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-slate-500 uppercase tracking-widest font-geist-mono">Interactions</p>
              <div className="flex gap-4">
                <Copy className="w-5 h-5 text-teal-500" />
                <ThumbsUp className="w-5 h-5 text-teal-500" />
                <Plus className="w-5 h-5 text-teal-500" />
              </div>
            </div>
          </div>
        </div>

        <Card className="border-slate-800 bg-teal-500/5 p-8 flex flex-col justify-center items-center text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-teal-500 flex items-center justify-center glow">
            <Sparkles className="w-10 h-10 text-slate-950" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white">Ready to Forge?</h3>
            <p className="text-slate-400 text-sm">Join the community of creators building the future of Tailwind.</p>
          </div>
          <Link href="/studio" className="w-full">
            <Button variant="primary" className="w-full glow">Create Component</Button>
          </Link>
        </Card>
      </section>
    </div>
  );
}
