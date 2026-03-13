"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  ArrowUp, 
  Copy, 
  Eye, 
  Search, 
  Filter, 
  ShieldCheck, 
  Trash2, 
  LayoutGrid, 
  List, 
  ArrowUpDown,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import LazyPreviewModal from "@/components/modals/LazyPreviewModal";
import { deleteComponent } from "@/app/actions/components";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { toast } from "sonner";

interface ExplorerGalleryClientProps {
  initialComponents: any[];
  category?: string;
  isAdmin?: boolean;
}

type SortOption = "newest" | "oldest" | "alphabetical" | "popularity";
type ViewLayout = "grid" | "list";

export default function ExplorerGalleryClient({ initialComponents, category, isAdmin }: ExplorerGalleryClientProps) {
  const [selectedComponent, setSelectedComponent] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [components, setComponents] = useState(initialComponents);
  const [viewLayout, setViewLayout] = useState<ViewLayout>("grid");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  // 1. Filtering
  const filteredComponents = components.filter(c => {
    const matchesSearch = searchQuery === "" || (
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.baseClass.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    const matchesCategory = !category || c.baseClass.toLowerCase() === category.toLowerCase();
    
    return matchesSearch && matchesCategory;
  });

  // 2. Sorting
  const sortedComponents = [...filteredComponents].sort((a, b) => {
    if (sortBy === "alphabetical") return a.title.localeCompare(b.title);
    if (sortBy === "newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    if (sortBy === "oldest") return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    if (sortBy === "popularity") return (b.upvotes || 0) - (a.upvotes || 0);
    return 0;
  });

  // 3. Pagination
  const totalPages = Math.ceil(sortedComponents.length / itemsPerPage);
  const paginatedComponents = sortedComponents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const displayCategory = category 
    ? category.charAt(0).toUpperCase() + category.slice(1) 
    : "Discovery Hub";

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this component as an admin?")) {
      const res = await deleteComponent(id);
      if (res.success) {
        setComponents(components.filter(c => c.id !== id));
        toast.success("Component deleted successfully");
      } else {
        toast.error(res.error || "Failed to delete component");
      }
    }
  };

  return (
    <div className="space-y-8 py-8">
      <header className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-teal-500/20 bg-teal-500/5 text-teal-400 text-xs font-mono">
            <span>01 // {category ? category.toUpperCase() : "EXPLORER GALLERY"}</span>
          </div>
          {isAdmin && (
            <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-teal-500/50 bg-teal-500/10 text-teal-400 text-[10px] font-mono animate-pulse">
              <ShieldCheck className="w-3 h-3" />
              ADMIN MODE ACTIVE
            </div>
          )}
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl font-bold tracking-tight text-white">{displayCategory}</h1>
            <p className="text-slate-400 max-w-2xl text-lg leading-relaxed">
              Browse, filter, and search for high-performance Tailwind v4 components.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-900/50 border border-slate-800 p-1 rounded-xl">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setViewLayout("grid")}
              className={cn("w-9 h-9 rounded-lg", viewLayout === "grid" ? "bg-teal-500/10 text-teal-400 glow" : "text-slate-500")}
            >
              <LayoutGrid className="w-4 h-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setViewLayout("list")}
              className={cn("w-9 h-9 rounded-lg", viewLayout === "list" ? "bg-teal-500/10 text-teal-400 glow" : "text-slate-500")}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Search & Sort Bar */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <Input 
              placeholder="Search assets by name, tag, or description..." 
              className="pl-12 bg-slate-900/50 border-slate-800 h-12 text-slate-200"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 h-12 bg-slate-900/50 border border-slate-800 rounded-2xl">
              <ArrowUpDown className="w-4 h-4 text-slate-500" />
              <select 
                className="bg-transparent text-sm text-slate-300 focus:outline-none font-geist-mono"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
              >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="alphabetical">A-Z</option>
                <option value="popularity">Popular</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Gallery Content */}
      {paginatedComponents.length > 0 ? (
        <div className={cn(
          "grid gap-8",
          viewLayout === "grid" ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"
        )}>
          {paginatedComponents.map((component) => (
            <Card key={component.id} className={cn(
              "group border-slate-800 bg-slate-900/50 hover:border-teal-500/50 transition-all duration-300",
              viewLayout === "list" && "flex flex-row items-center p-4 gap-6 h-40"
            )}>
              {viewLayout === "grid" ? (
                <>
                  <CardHeader className="border-b border-slate-800/50">
                    <div className="flex items-center justify-between gap-4">
                      <CardTitle className="text-lg font-bold text-white group-hover:text-teal-400 transition-colors truncate">
                        {component.title}
                      </CardTitle>
                      <div className="flex items-center gap-1.5 text-sm text-teal-500 font-mono shrink-0">
                        <ArrowUp className="w-4 h-4" />
                        {component.upvotes || 0}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <Image 
                          src={component.author?.image || `https://api.dicebear.com/8.x/notionists/svg?seed=${component.author?.name || 'anon'}`} 
                          alt={component.author?.name || 'Author'} 
                          width={24}
                          height={24}
                          className="w-6 h-6 rounded-full border border-slate-700 object-cover" 
                        />
                        <span className="font-geist-mono truncate">{component.author?.name || component.author?.username || 'Anonymous'}</span>
                      </div>
                      {isAdmin && (
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-slate-600 hover:text-red-500"
                          onClick={() => handleDelete(component.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  
                  <CardContent className="p-0 aspect-video bg-slate-950/50 flex items-center justify-center border-b border-slate-800/50 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative w-full h-full flex items-center justify-center p-6 overflow-hidden">
                      <style dangerouslySetInnerHTML={{ __html: component.cssCode || "" }} />
                      <div 
                        className="scale-[0.6] origin-center transition-transform group-hover:scale-[0.65]"
                        dangerouslySetInnerHTML={{ __html: component.htmlCode }}
                      />
                    </div>
                  </CardContent>

                  <CardFooter className="flex-col items-start gap-6 p-6">
                    <div className="flex flex-wrap gap-2">
                      <span className="text-[10px] font-geist-mono bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-slate-700 uppercase tracking-tighter">
                        {component.baseClass}
                      </span>
                      <span className="text-[10px] font-geist-mono bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-slate-700 uppercase tracking-tighter">
                        v4
                      </span>
                    </div>
                    
                    <div className="flex gap-3 w-full">
                      <Button 
                        variant="primary" 
                        className="flex-1 gap-2.5 glow font-bold"
                        onClick={() => {
                          navigator.clipboard.writeText(component.htmlCode);
                          toast.success("Code copied to clipboard!");
                        }}
                      >
                        <Copy className="w-4 h-4" />
                        Copy
                      </Button>
                      <Button 
                        variant="outline" 
                        className="flex-1 gap-2.5 border-slate-700 hover:bg-slate-800 hover:text-teal-400"
                        onClick={() => setSelectedComponent(component)}
                      >
                        <Eye className="w-4 h-4" />
                        Preview
                      </Button>
                    </div>
                  </CardFooter>
                </>
              ) : (
                <>
                  <div className="w-48 h-full bg-slate-950/50 rounded-2xl flex items-center justify-center border border-slate-800 relative overflow-hidden shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <style dangerouslySetInnerHTML={{ __html: component.cssCode || "" }} />
                    <div className="scale-[0.35] origin-center" dangerouslySetInnerHTML={{ __html: component.htmlCode }} />
                  </div>
                  
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-white group-hover:text-teal-400 transition-colors truncate">{component.title}</h3>
                      <div className="flex items-center gap-1.5 text-sm text-teal-500 font-mono">
                        <ArrowUp className="w-4 h-4" />
                        {component.upvotes || 0}
                      </div>
                    </div>
                    <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">{component.description || "A high-performance Tailwind v4 component forged for the community."}</p>
                    <div className="flex items-center gap-4 text-xs font-geist-mono text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <Image src={component.author?.image || `https://api.dicebear.com/8.x/notionists/svg?seed=${component.author?.name}`} width={16} height={16} className="w-4 h-4 rounded-full object-cover" alt="" />
                        <span>{component.author?.name || "Anonymous"}</span>
                      </div>
                      <span className="uppercase tracking-widest">{component.baseClass}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 shrink-0">
                    <Button variant="primary" size="sm" className="w-24 glow" onClick={() => setSelectedComponent(component)}>Preview</Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-24 border-slate-800" 
                      onClick={() => {
                        navigator.clipboard.writeText(component.htmlCode);
                        toast.success("Code copied to clipboard!");
                      }}
                    >
                      Copy
                    </Button>
                  </div>
                </>
              )}
            </Card>
          ))}
        </div>
      ) : (
        <div className="h-64 flex flex-col items-center justify-center border border-dashed border-slate-800 rounded-[2.5rem] space-y-4">
          <div className="text-4xl opacity-20 text-teal-500">≋</div>
          <p className="text-slate-500 font-geist-mono uppercase tracking-widest text-sm">No assets found matching your criteria</p>
          <Button variant="outline" className="border-teal-500/30 text-teal-400 hover:bg-teal-500/10" onClick={() => { setSearchQuery(""); setCurrentPage(1); }}>
            Clear Search
          </Button>
        </div>
      )}

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-6 pt-12">
          <Button 
            variant="outline" 
            size="icon" 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            className="w-10 h-10 border-slate-800 rounded-xl disabled:opacity-30"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          
          <div className="flex items-center gap-2">
            {[...Array(totalPages)].map((_, i) => (
              <Button
                key={i}
                variant="ghost"
                onClick={() => setCurrentPage(i + 1)}
                className={cn(
                  "w-10 h-10 rounded-xl font-mono text-sm",
                  currentPage === i + 1 ? "bg-teal-500/10 text-teal-400 glow" : "text-slate-500"
                )}
              >
                {i + 1}
              </Button>
            ))}
          </div>

          <Button 
            variant="outline" 
            size="icon" 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            className="w-10 h-10 border-slate-800 rounded-xl disabled:opacity-30"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      )}

      {selectedComponent && (
        <LazyPreviewModal 
          component={selectedComponent} 
          isOpen={!!selectedComponent} 
          onClose={() => setSelectedComponent(null)} 
        />
      )}
    </div>
  );
}
