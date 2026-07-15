"use client"

import { useState } from "react"
import {
  Menu,
  Home,
  Search,
  Shield,
  Settings,
  HelpCircle,
  User,
  ChevronRight,
  Gem,
  X,
  FolderOpen,
  Database,
  LogOut,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ThemeToggle } from "./theme-toggle"
import { useAuth } from "@/contexts/auth-context"

export default function SidebarMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const { user, logout } = useAuth()

  const menuItems = [
    {
      icon: Home,
      label: "Dashboard",
      href: "/dashboard",
      description: "Main authentication dashboard",
    },
    {
      icon: Search,
      label: "Comparison",
      href: "/comparison",
      description: "Detailed 3D model comparison",
    },
    {
      icon: FolderOpen,
      label: "Library",
      href: "/library",
      description: "3D twin model collection",
    },
    {
      icon: Shield,
      label: "Security",
      href: "/security",
      description: "Security protocols and certificates",
    },
    {
      icon: Settings,
      label: "Settings",
      href: "/settings",
      description: "Application preferences",
    },
  ]

  const accountItems = [
    {
      icon: User,
      label: "Profile",
      href: "/profile",
      description: "Manage your account",
    },
    {
      icon: HelpCircle,
      label: "Help & Support",
      href: "/help",
      description: "Get assistance",
    },
  ]

  const adminItems = [
    {
      icon: Database,
      label: "Admin Dashboard",
      href: "/admin",
      description: "System administration",
    },
  ]

  const isActive = (href: string) => {
    return pathname === href
  }

  const handleLogout = () => {
    logout()
    setIsOpen(false)
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="p-2">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-80 p-0">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-700 dark:to-purple-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Gem className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">JewelAuth AI</h2>
                  <p className="text-sm text-blue-100">3D Twin Authentication</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* User Info */}
            {user && (
              <div className="mt-4 flex items-center space-x-3 p-3 bg-white/10 rounded-lg">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={user.avatar || "/placeholder.svg"} alt={`${user.firstName} ${user.lastName}`} />
                  <AvatarFallback className="bg-white/20 text-white">
                    {user.firstName[0]}
                    {user.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-xs text-blue-100 truncate">{user.email}</p>
                </div>
                {user.role === "admin" && (
                  <Badge variant="secondary" className="text-xs bg-white/20 text-white border-white/30">
                    Admin
                  </Badge>
                )}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex-1 p-6 space-y-6">
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Navigation
              </h3>
              {menuItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                    <div
                      className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 group ${
                        isActive(item.href)
                          ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 shadow-sm"
                          : "hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300 hover:shadow-sm"
                      }`}
                    >
                      <Icon
                        className={`h-5 w-5 ${isActive(item.href) ? "text-blue-600 dark:text-blue-400" : "text-gray-500 dark:text-gray-400"}`}
                      />
                      <div className="flex-1">
                        <p className="font-medium">{item.label}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{item.description}</p>
                      </div>
                      {isActive(item.href) && <ChevronRight className="h-4 w-4 text-blue-600 dark:text-blue-400" />}
                    </div>
                  </Link>
                )
              })}
            </div>

            <Separator />

            {/* Account Section */}
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Account</h3>
              {accountItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                    <div
                      className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 group ${
                        isActive(item.href)
                          ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 shadow-sm"
                          : "hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300 hover:shadow-sm"
                      }`}
                    >
                      <Icon
                        className={`h-5 w-5 ${isActive(item.href) ? "text-blue-600 dark:text-blue-400" : "text-gray-500 dark:text-gray-400"}`}
                      />
                      <div className="flex-1">
                        <p className="font-medium">{item.label}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{item.description}</p>
                      </div>
                      {isActive(item.href) && <ChevronRight className="h-4 w-4 text-blue-600 dark:text-blue-400" />}
                    </div>
                  </Link>
                )
              })}
            </div>

            <Separator />

            {/* Admin Section - Only show for admin users */}
            {user?.role === "admin" && (
              <>
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Administration
                  </h3>
                  {adminItems.map((item) => {
                    const Icon = item.icon
                    return (
                      <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                        <div
                          className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 group ${
                            isActive(item.href)
                              ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800 shadow-sm"
                              : "hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300 hover:shadow-sm"
                          }`}
                        >
                          <Icon
                            className={`h-5 w-5 ${isActive(item.href) ? "text-red-600 dark:text-red-400" : "text-gray-500 dark:text-gray-400"}`}
                          />
                          <div className="flex-1">
                            <p className="font-medium">{item.label}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{item.description}</p>
                          </div>
                          {isActive(item.href) && <ChevronRight className="h-4 w-4 text-red-600 dark:text-red-400" />}
                        </div>
                      </Link>
                    )
                  })}
                </div>

                <Separator />
              </>
            )}

            {/* Theme Controls */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Preferences
              </h3>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Theme</span>
                <ThemeToggle />
              </div>
            </div>

            <Separator />

            {/* Logout */}
            <Button
              onClick={handleLogout}
              variant="ghost"
              className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
            >
              <LogOut className="h-4 w-4 mr-3" />
              Sign Out
            </Button>
          </div>

          {/* Footer */}
          <div className="p-6 border-t bg-gray-50 dark:bg-slate-800">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">System Status</span>
                <Badge
                  variant="outline"
                  className="text-green-700 dark:text-green-300 border-green-300 dark:border-green-700"
                >
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  Online
                </Badge>
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
                <p>• All systems operational</p>
                <p>• Security protocols active</p>
                <p>• Quantum encryption enabled</p>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
