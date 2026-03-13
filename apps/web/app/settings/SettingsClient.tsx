"use client";

import React, { useState } from "react";
import { 
  User, 
  Lock, 
  Bell, 
  Palette, 
  ShieldCheck, 
  Loader2, 
  CheckCircle2,
  Monitor,
  Eye,
  Settings as SettingsIcon
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { updateProfileAction, changePasswordAction } from "@/app/actions/components";
import { cn } from "@/lib/utils";
import Image from "next/image";

import ProfileImageUpload from './ProfileImageUpload';

interface SettingsClientProps {
  user: any;
}

type SettingsTab = "profile" | "security" | "notifications" | "appearance";

export default function SettingsClient({ user }: SettingsClientProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "security", label: "Security", icon: Lock },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "appearance", label: "Appearance", icon: Palette },
  ];

  async function handleProfileUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: "", text: "" });
    const formData = new FormData(e.currentTarget);
    const result = await updateProfileAction(formData);
    if (result?.success) {
      setMessage({ type: "success", text: "Profile updated successfully!" });
    } else {
      setMessage({ type: "error", text: result?.error || "Failed to update profile" });
    }
    setIsLoading(false);
  }

  async function handlePasswordChange(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: "", text: "" });
    const formData = new FormData(e.currentTarget);
    const result = await changePasswordAction(formData);
    if (result?.success) {
      setMessage({ type: "success", text: "Password changed successfully!" });
      (e.target as HTMLFormElement).reset();
    } else {
      setMessage({ type: "error", text: result?.error || "Failed to change password" });
    }
    setIsLoading(false);
  }

  return (
    <div className="max-w-5xl mx-auto py-8 space-y-8">
      <header className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-teal-500/20 bg-teal-500/5 text-teal-400 text-xs font-mono">
          <span>05 // USER SETTINGS</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-white">System Configuration</h1>
        <p className="text-slate-400 max-w-2xl text-lg leading-relaxed font-geist-mono">
          Manage your forge identity, security protocols, and interface preferences.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8">
        {/* Navigation Sidebar */}
        <aside className="space-y-2">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              variant="ghost"
              onClick={() => {
                setActiveTab(tab.id as SettingsTab);
                setMessage({ type: "", text: "" });
              }}
              className={cn(
                "w-full justify-start gap-3 h-12 rounded-xl transition-all duration-300",
                activeTab === tab.id 
                  ? "bg-teal-500/10 text-teal-400 glow border border-teal-500/20" 
                  : "text-slate-500 hover:text-slate-200 hover:bg-slate-900"
              )}
            >
              <tab.icon className="w-4 h-4" />
              <span className="font-bold">{tab.label}</span>
            </Button>
          ))}
        </aside>

        {/* Content Area */}
        <div className="space-y-6">
          {message.text && (
            <div className={cn(
              "p-4 rounded-2xl border flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300",
              message.type === "success" 
                ? "bg-teal-500/10 border-teal-500/20 text-teal-400" 
                : "bg-red-500/10 border-red-500/20 text-red-400"
            )}>
              {message.type === "success" ? <CheckCircle2 className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
              <p className="text-sm font-bold font-geist-mono">{message.text}</p>
            </div>
          )}

          {activeTab === "profile" && (
            <Card className="border-slate-800 bg-slate-900/50 p-8 space-y-8">
              <div className="flex items-center gap-6">
                <div className="relative group">
                  <div className="w-20 h-20 rounded-full border-2 border-slate-800 p-1 group-hover:border-teal-500/50 transition-all duration-500 overflow-hidden">
                    <Image 
                      src={user.image || `https://api.dicebear.com/8.x/notionists/svg?seed=${user.name}`} 
                      width={80}
                      height={80}
                      className="w-full h-full rounded-full bg-slate-950 object-cover" 
                      alt="Avatar" 
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-slate-950 border border-slate-800 p-1.5 rounded-full text-slate-500 hover:text-teal-400 cursor-pointer transition-colors">
                    <SettingsIcon className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{user.name}</h3>
                  <p className="text-sm text-slate-500 font-geist-mono uppercase tracking-widest">@{user.username || 'smith'}</p>
                </div>
              </div>

              <form onSubmit={handleProfileUpdate} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-geist-mono text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                    <Input name="name" defaultValue={user.name} className="bg-slate-950 border-slate-800 h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-geist-mono text-slate-500 uppercase tracking-widest ml-1">Username</label>
                    <Input name="username" defaultValue={user.username} className="bg-slate-950 border-slate-800 h-12" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-geist-mono text-slate-500 uppercase tracking-widest ml-1">Email (Immutable)</label>
                  <Input defaultValue={user.email} disabled className="bg-slate-950 border-slate-800 h-12 opacity-50 cursor-not-allowed" />
                </div>
                <Button variant="primary" type="submit" disabled={isLoading} className="px-8 h-12 glow font-bold">
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Changes"}
                </Button>
              </form>

              <div className="border-t border-slate-800 my-8"></div>

              <ProfileImageUpload />
            </Card>
          )}

          {activeTab === "security" && (
            <Card className="border-slate-800 bg-slate-900/50 p-8 space-y-8">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-white">Password Authentication</h3>
                <p className="text-sm text-slate-500">Update your security credentials regularly to maintain vault integrity.</p>
              </div>

              <form onSubmit={handlePasswordChange} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-geist-mono text-slate-500 uppercase tracking-widest ml-1">Current Password</label>
                  <Input name="currentPassword" type="password" required className="bg-slate-950 border-slate-800 h-12" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-geist-mono text-slate-500 uppercase tracking-widest ml-1">New Password</label>
                    <Input name="newPassword" type="password" required className="bg-slate-950 border-slate-800 h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-geist-mono text-slate-500 uppercase tracking-widest ml-1">Confirm New Password</label>
                    <Input type="password" required className="bg-slate-950 border-slate-800 h-12" />
                  </div>
                </div>
                <Button variant="primary" type="submit" disabled={isLoading} className="px-8 h-12 glow font-bold">
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Update Credentials"}
                </Button>
              </form>
            </Card>
          )}

          {activeTab === "notifications" && (
            <Card className="border-slate-800 bg-slate-900/50 p-8 space-y-8">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-white">Transmission Alerts</h3>
                <p className="text-sm text-slate-500">Configure how you receive updates from the CSS-Forge network.</p>
              </div>

              <div className="space-y-4">
                {[
                  { label: "Asset Upvotes", desc: "Receive alerts when your components are upvoted." },
                  { label: "New Collections", desc: "Get notified when someone adds your asset to a vault." },
                  { label: "System Updates", desc: "Critical maintenance and Tailwind v4 engine news." }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-950/50 border border-slate-800">
                    <div>
                      <p className="text-sm font-bold text-white">{item.label}</p>
                      <p className="text-xs text-slate-500">{item.desc}</p>
                    </div>
                    <div className="w-12 h-6 bg-slate-800 rounded-full relative cursor-pointer group">
                      <div className={cn(
                        "absolute top-1 left-1 w-4 h-4 rounded-full transition-all duration-300",
                        i < 2 ? "bg-teal-500 glow left-7" : "bg-slate-600"
                      )} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {activeTab === "appearance" && (
            <Card className="border-slate-800 bg-slate-900/50 p-8 space-y-8">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-white">Interface Visuals</h3>
                <p className="text-sm text-slate-500">Customize the aesthetic parameters of your forge workspace.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-[2.5rem] border-2 border-teal-500/50 bg-slate-950/50 space-y-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10"><Monitor className="w-12 h-12" /></div>
                  <div className="w-8 h-8 rounded-lg bg-teal-500 glow" />
                  <div>
                    <p className="font-bold text-white">Blueprint Dark</p>
                    <p className="text-xs text-slate-500">The classic slate and teal aesthetic.</p>
                  </div>
                  <div className="absolute bottom-4 right-6"><CheckCircle2 className="w-5 h-5 text-teal-500" /></div>
                </div>

                <div className="p-6 rounded-[2.5rem] border-2 border-slate-800 bg-slate-900/30 space-y-4 relative grayscale opacity-50 cursor-not-allowed">
                  <div className="w-8 h-8 rounded-lg bg-blue-500" />
                  <div>
                    <p className="font-bold text-slate-400">Cyber Cobalt</p>
                    <p className="text-xs text-slate-600">Coming soon to the forge network.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-800">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Forge Window Prefs</h4>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-950 border border-slate-800"><Eye className="w-4 h-4 text-teal-500" /></div>
                    <p className="text-sm text-slate-300">Live Component Previews</p>
                  </div>
                  <div className="w-12 h-6 bg-teal-500/20 rounded-full relative cursor-pointer">
                    <div className="absolute top-1 left-7 w-4 h-4 bg-teal-500 glow rounded-full" />
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
