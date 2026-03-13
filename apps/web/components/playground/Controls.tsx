"use client";

import { Settings2 } from "lucide-react";

interface ControlOption {
  id: string;
  label: string;
  type: "slider" | "color" | "select";
  min?: number;
  max?: number;
  value: string | number;
  onChange: (id: string, value: string | number) => void;
}

interface ControlsProps {
  controls: ControlOption[];
}

export function Controls({ controls }: ControlsProps) {
  return (
    <div className="w-full lg:w-96 bg-white dark:bg-zinc-900 border rounded-[2rem] p-8 space-y-8 shadow-sm">
      <div className="flex items-center gap-3 pb-6 border-b dark:border-zinc-800">
        <div className="w-10 h-10 bg-brand-50 dark:bg-brand-900/30 rounded-xl flex items-center justify-center">
          <Settings2 className="w-5 h-5 text-brand-600 dark:text-brand-400" />
        </div>
        <h3 className="font-bold text-xl">Customization</h3>
      </div>
      
      <div className="space-y-8">
        {controls.map((control) => (
          <div key={control.id} className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                {control.label}
              </label>
              <span className="text-xs font-mono px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-md">
                {control.value}
              </span>
            </div>
            
            {control.type === "slider" && (
              <input
                type="range"
                min={control.min}
                max={control.max}
                value={control.value}
                onChange={(e) => control.onChange(control.id, parseInt(e.target.value))}
                className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full appearance-none cursor-pointer accent-brand-600"
              />
            )}
            
            {control.type === "color" && (
              <div className="relative group">
                <input
                  type="color"
                  value={control.value}
                  onChange={(e) => control.onChange(control.id, e.target.value)}
                  className="w-full h-12 rounded-xl border-4 border-zinc-100 dark:border-zinc-800 p-0 cursor-pointer overflow-hidden transition-all hover:scale-[1.02]"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
