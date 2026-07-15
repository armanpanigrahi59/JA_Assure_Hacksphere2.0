"use client"

import { Gem } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"
import SidebarMenu from "./sidebar-menu"

interface ThemeAwareHeaderProps {
  title?: string
  subtitle?: string
  showThemeToggle?: boolean
}

export function ThemeAwareHeader({
  title = "JewelAuth AI",
  subtitle = "3D Twin Authentication System",
  showThemeToggle = true,
}: ThemeAwareHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 theme-transition">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center space-x-4">
          <SidebarMenu />
          <div className="flex items-center space-x-3">
            <div className="p-2 original-accent rounded-lg">
              <Gem className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold font-serif">{title}</h1>
              <p className="text-sm text-muted-foreground">{subtitle}</p>
            </div>
          </div>
        </div>

        {showThemeToggle && (
          <div className="flex items-center space-x-2">
            <ThemeToggle />
          </div>
        )}
      </div>
    </header>
  )
}
