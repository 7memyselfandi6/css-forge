"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ComponentPreview } from "@/components/playground/ComponentPreview";
import { Controls } from "@/components/playground/Controls";
import { CodeDisplay } from "@/components/playground/CodeDisplay";
import { ChevronLeft, Share2, Heart, Download } from "lucide-react";
import Link from "next/link";

function PlaygroundContent() {
  const searchParams = useSearchParams();
  const componentId = searchParams.get("id");

  const [params, setParams] = useState({
    fontSize: 16,
    borderRadius: 16,
    primaryColor: "#3b82f6",
    padding: 16,
    borderWidth: 0,
  });

  const { data: component, isLoading } = useQuery({
    queryKey: ["component", componentId],
    queryFn: async () => {
      if (!componentId) return null;
      const res = await fetch(`http://localhost:3001/components/${componentId}`);
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
    enabled: !!componentId,
  });

  const handleParamChange = (id: string, value: string | number) => {
    setParams((prev) => ({ ...prev, [id]: value }));
  };

  const css = component?.cssCode || `
.cl-btn {
  font-size: ${params.fontSize}px;
  border-radius: ${params.borderRadius}px;
  background-color: ${params.primaryColor};
  padding: ${params.padding}px ${params.padding * 2.5}px;
  color: white;
  border: ${params.borderWidth}px solid rgba(0,0,0,0.1);
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-weight: 700;
  box-shadow: 0 10px 15px -3px rgba(59, 130, 246, 0.3);
  letter-spacing: -0.01em;
}

.cl-btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.1);
  box-shadow: 0 20px 25px -5px rgba(59, 130, 246, 0.4);
}

.cl-btn:active {
  transform: translateY(0);
}
`;

  const html = component?.htmlCode || `<button class="cl-btn">Explore Forge</button>`;

  const controls = [
    {
      id: "fontSize",
      label: "Font Size",
      type: "slider" as const,
      min: 12,
      max: 48,
      value: params.fontSize,
      onChange: handleParamChange,
    },
    {
      id: "borderRadius",
      label: "Radius",
      type: "slider" as const,
      min: 0,
      max: 100,
      value: params.borderRadius,
      onChange: handleParamChange,
    },
    {
      id: "padding",
      label: "Padding",
      type: "slider" as const,
      min: 8,
      max: 40,
      value: params.padding,
      onChange: handleParamChange,
    },
    {
      id: "borderWidth",
      label: "Stroke",
      type: "slider" as const,
      min: 0,
      max: 8,
      value: params.borderWidth,
      onChange: handleParamChange,
    },
    {
      id: "primaryColor",
      label: "Brand Color",
      type: "color" as const,
      value: params.primaryColor,
      onChange: handleParamChange,
    },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-brand-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <nav className="h-20 border-b dark:border-zinc-800 flex items-center px-8 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link 
              href="/" 
              className="p-3 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-2xl transition-colors text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
            >
              <ChevronLeft size={24} />
            </Link>
            <div>
              <h1 className="text-xl font-bold tracking-tight">
                {component?.title || "Component Playground"}
              </h1>
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest">
                Interactive Preview
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-3 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-2xl transition-colors text-zinc-500">
              <Share2 size={20} />
            </button>
            <button className="p-3 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-2xl transition-colors text-zinc-500">
              <Heart size={20} />
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-brand-600 text-white rounded-2xl font-bold text-sm hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/20">
              <Download size={18} />
              Save Library
            </button>
          </div>
        </div>
      </nav>

      <main className="container mx-auto p-8 lg:p-12">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="flex-1 w-full space-y-8">
            <ComponentPreview html={html} css={css} />
            <CodeDisplay html={html} css={css} />
          </div>
          <Controls controls={controls} />
        </div>
      </main>
    </div>
  );
}

export default function PlaygroundPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-brand-600 border-t-transparent" />
      </div>
    }>
      <PlaygroundContent />
    </Suspense>
  );
}
