import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"

// Define the valid variants and sizes
export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "link" | "default"
export type ButtonSize = "default" | "sm" | "lg" | "icon"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    
    // Logic for Tailwind v4 Glowing Teal classes
    const variants = {
      default: "bg-slate-800 text-white hover:bg-slate-700",
      primary: "bg-teal-500 text-slate-950 hover:bg-teal-400 glow font-bold",
      secondary: "bg-slate-800 text-slate-200 hover:bg-slate-700",
      outline: "border border-slate-700 bg-transparent hover:bg-slate-800",
      ghost: "hover:bg-slate-800 hover:text-teal-400",
      link: "text-teal-500 underline-offset-4 hover:underline",
    }

    const sizes = {
      default: "h-10 px-4 py-2",
      sm: "h-9 px-3",
      lg: "h-11 px-8",
      icon: "h-10 w-10", // This fixes the "icon" error
    }

    return (
      <Comp
        className={cn(
          "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
