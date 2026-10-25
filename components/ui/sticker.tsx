import type React from "react"
import { cn } from "@/lib/utils"
import type { HTMLAttributes } from "react"

interface StickerProps extends HTMLAttributes<HTMLDivElement> {
  color?: "green" | "pink" | "yellow" | "blue"
  rotate?: "left" | "right" | "none"
  className?: string
  children: React.ReactNode
}

export function Sticker({ color = "green", rotate = "none", className, children, ...props }: StickerProps) {
  const colorClasses = {
    green: "bg-green-primary/20 text-green-primary border-green-primary/30 hover:bg-green-primary/30",
    pink: "bg-pink-light/35 text-pink-primary border-pink-primary/30 hover:bg-pink-light/55",
    yellow: "bg-yellow-light/35 text-yellow-primary border-yellow-primary/30 hover:bg-yellow-light/55",
    blue: "bg-blue-light/35 text-blue-primary border-blue-primary/30 hover:bg-blue-light/55",
  }

  const rotateClasses = {
    left: "-rotate-3 hover:rotate-2",
    right: "rotate-3 hover:-rotate-2",
    none: "hover:-rotate-2",
  }

  return (
    <div
      className={cn(
        "inline-flex px-4 py-1 rounded-full font-medium text-sm shadow-2xs border cursor-default select-none transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 hover:-translate-y-1",
        colorClasses[color],
        rotateClasses[rotate],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
