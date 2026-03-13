import type { Metadata } from "next";
import { getComponentsByCategory, getAuthSession } from "@/app/actions/components";
import ExplorerGalleryClient from "./ExplorerGalleryClient";

export const metadata: Metadata = {
  title: "Explorer Gallery | CSS-Forge",
};

interface PageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ExplorerGalleryPage({ searchParams }: PageProps) {
  const { category } = await searchParams;
  let initialComponents = await getComponentsByCategory(category);
  const session = await getAuthSession();
  
  // @ts-expect-error - role is added in session callback
  const isAdmin = session?.user?.role === "ADMIN";

  // Handle category specific fallbacks for demo
  if (category) {
    initialComponents = DEMO_COMPONENTS.filter(c => c.baseClass === category.toLowerCase()) as unknown as any[];
  } else if (initialComponents.length === 0) {
    initialComponents = DEMO_COMPONENTS as unknown as any[];
  }

  return (
    <ExplorerGalleryClient 
      key={category || "all"}
      initialComponents={JSON.parse(JSON.stringify(initialComponents))} 
      category={category} 
      isAdmin={isAdmin}
    />
  );
}

const DEMO_COMPONENTS = [
  {
    id: "glass-card",
    title: "Posule Glass Card",
    baseClass: "cards",
    description: "Synthetically forged using Tailwind v4 glass utilities.",
    htmlCode: `<div class="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
  <h3 class="text-xl font-bold text-white mb-2">Glassmorphism Card</h3>
  <p class="text-white/60 text-sm leading-relaxed">
    Synthetically forged using Tailwind v4 glass utilities.
  </p>
  <button class="mt-6 px-6 py-2 bg-teal-500/20 text-teal-300 border border-teal-500/30 rounded-xl hover:bg-teal-500/30 transition-all">
    Forge Code
  </button>
</div>`,
    pureHtmlCode: `<div class="glass-card">
  <h3 class="card-title">Glassmorphism Card</h3>
  <p class="card-text">
    Synthetically forged using Pure CSS.
  </p>
  <button class="card-btn">
    Forge Code
  </button>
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
}
.card-btn {
  margin-top: 1.5rem;
  padding: 0.5rem 1.5rem;
  background: rgba(20, 184, 166, 0.2);
  color: #5eead4;
  border: 1px solid rgba(20, 184, 166, 0.3);
  border-radius: 0.75rem;
  cursor: pointer;
  transition: all 0.3s;
}
.card-btn:hover {
  background: rgba(20, 184, 166, 0.3);
}`,
    author: {
      name: "Crypte's Studio",
      username: "crypter",
      image: "https://api.dicebear.com/8.x/notionists/svg?seed=crypter"
    },
    createdAt: new Date().toISOString()
  },
  {
    id: "neon-button",
    title: "Neon Pulse Button",
    baseClass: "buttons",
    description: "High-performance Tailwind v4 button with neon glow.",
    htmlCode: `<button class="px-8 py-3 bg-teal-500 text-slate-950 font-bold rounded-xl shadow-[0_0_20px_rgba(20,184,166,0.5)] hover:shadow-[0_0_30px_rgba(20,184,166,0.8)] transition-all active:scale-95">
  Pulse Engine
</button>`,
    pureHtmlCode: `<button class="neon-btn">
  Pulse Engine
</button>`,
    cssCode: `.neon-btn {
  padding: 0.75rem 2rem;
  background: #14b8a6;
  color: #020617;
  font-weight: 700;
  border: none;
  border-radius: 0.75rem;
  box-shadow: 0 0 20px rgba(20, 184, 166, 0.5);
  cursor: pointer;
  transition: all 0.3s;
}
.neon-btn:hover {
  box-shadow: 0 0 30px rgba(20, 184, 166, 0.8);
}
.neon-btn:active {
  transform: scale(0.95);
}`,
    author: {
      name: "System Core",
      username: "system",
      image: "https://api.dicebear.com/8.x/notionists/svg?seed=system"
    },
    createdAt: new Date().toISOString()
  },
  {
    id: "login-form",
    title: "Vault Access Form",
    baseClass: "forms",
    description: "Secure entry form with geometric design tokens.",
    htmlCode: `<div class="w-full max-w-sm space-y-4 p-8 bg-slate-900 border border-slate-800 rounded-[2rem]">
  <div class="space-y-2">
    <label class="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Access Code</label>
    <input type="password" class="w-full h-12 bg-slate-950 border border-slate-800 rounded-xl px-4 text-white focus:border-teal-500/50 outline-none" placeholder="••••••••" />
  </div>
  <button class="w-full h-12 bg-teal-500/10 border border-teal-500/20 text-teal-400 font-bold rounded-xl hover:bg-teal-500/20 transition-all">
    Unlock Vault
  </button>
</div>`,
    pureHtmlCode: `<div class="vault-form">
  <div class="form-group">
    <label class="form-label">Access Code</label>
    <input type="password" class="form-input" placeholder="••••••••" />
  </div>
  <button class="form-btn">
    Unlock Vault
  </button>
</div>`,
    cssCode: `.vault-form {
  width: 100%;
  max-width: 24rem;
  padding: 2rem;
  background: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 2rem;
}
.form-group {
  margin-bottom: 1rem;
}
.form-label {
  display: block;
  font-size: 10px;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 0.5rem;
  margin-left: 0.25rem;
}
.form-input {
  width: 100%;
  height: 3rem;
  background: #020617;
  border: 1px solid #1e293b;
  border-radius: 0.75rem;
  padding: 0 1rem;
  color: white;
  outline: none;
}
.form-input:focus {
  border-color: rgba(20, 184, 166, 0.5);
}
.form-btn {
  width: 100%;
  height: 3rem;
  background: rgba(20, 184, 166, 0.1);
  border: 1px solid rgba(20, 184, 166, 0.2);
  color: #2dd4bf;
  font-weight: 700;
  border-radius: 0.75rem;
  cursor: pointer;
  transition: all 0.3s;
}
.form-btn:hover {
  background: rgba(20, 184, 166, 0.2);
}`,
    author: {
      name: "Security Protocol",
      username: "sentinel",
      image: "https://api.dicebear.com/8.x/notionists/svg?seed=sentinel"
    },
    createdAt: new Date().toISOString()
  }
];
