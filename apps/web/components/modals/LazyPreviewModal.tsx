"use client";

import React, { lazy, Suspense } from "react";
import { Loader2 } from "lucide-react";

// Lazy load the preview modal since it's only shown on click
const ComponentPreviewModal = lazy(() => import("@/components/modals/ComponentPreviewModal"));

// Loading fallback
const LoadingOverlay = () => (
  <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/20 backdrop-blur-sm">
    <Loader2 className="w-8 h-8 text-teal-500 animate-spin" />
  </div>
);

export default function LazyPreviewModal({ component, isOpen, onClose }: { component: any, isOpen: boolean, onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <Suspense fallback={<LoadingOverlay />}>
      <ComponentPreviewModal component={component} isOpen={isOpen} onClose={onClose} />
    </Suspense>
  );
}
