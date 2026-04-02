import * as React from "react"
import { cn } from "@/src/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "accent" | "outline" | "ghost"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap text-sm font-bold uppercase tracking-widest transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 border-2 border-ink",
          {
            "bg-ink text-paper hover:bg-accent hover:border-accent hover:text-white hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(10,10,10,1)]": variant === "default",
            "bg-accent text-white border-accent hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(10,10,10,1)]": variant === "accent",
            "bg-paper text-ink hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(10,10,10,1)]": variant === "outline",
            "border-transparent bg-transparent text-ink hover:bg-ink hover:text-paper": variant === "ghost",
            "h-12 px-6 py-3": size === "default",
            "h-10 px-4": size === "sm",
            "h-16 px-10 text-lg": size === "lg",
            "h-12 w-12": size === "icon",
          },
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
