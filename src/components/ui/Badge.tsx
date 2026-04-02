import * as React from "react"
import { cn } from "@/src/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "accent" | "outline"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center border-2 border-ink px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider transition-colors",
        {
          "bg-ink text-paper": variant === "default",
          "bg-accent text-white border-accent": variant === "accent",
          "bg-paper text-ink": variant === "outline",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
