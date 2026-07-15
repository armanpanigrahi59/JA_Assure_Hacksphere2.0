"use client"

import { useState } from "react"
import { Menu, Home, Search, Shield, Settings, HelpCircle, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const menuItems = [
    {
      icon: Home,
      label: "Home",
      href: "/",
      description: "Main authentication dashboard",
    },
    {
      icon: Search,
      label: "Comparison",
      href: "/comparison",
      description: "Detailed 3D model comparison",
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

  const isActive = (href: string) => {
    return pathname === href
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-80">
        <SheetHeader>
          <SheetTitle className="flex items-center space-x-2">
            <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg">
              <Shield className="h-4 w-4 text-white" />
            </div>
            <span>JewelAuth AI</span>
          </SheetTitle>
          <SheetDescription>3D Twin Authentication System</SheetDescription>
        </SheetHeader>

        <div className="mt-8 space-y-4">
          {/* Navigation Items */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Navigation</h3>
            {menuItems.map((item) => {
              const Icon = item.icon
              return (
                <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                  <div
                    className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                      isActive(item.href)
                        ? "bg-blue-100 text-blue-700 border border-blue-200"
                        : "hover:bg-gray-100 text-gray-700"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <div className="flex-1">
                      <p className="font-medium">{item.label}</p>
                      <p className="text-xs text-gray-500">{item.description}</p>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>

          <Separator />

          {/* User Section */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Account</h3>
            <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 cursor-pointer">
              <User className="h-5 w-5 text-gray-600" />
              <div className="flex-1">
                <p className="font-medium text-gray-700">Profile</p>
                <p className="text-xs text-gray-500">Manage your account</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 cursor-pointer">
              <HelpCircle className="h-5 w-5 text-gray-600" />
              <div className="flex-1">
                <p className="font-medium text-gray-700">Help & Support</p>
                <p className="text-xs text-gray-500">Get assistance</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Status Section */}
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-green-800">System Status</span>
            </div>
            <p className="text-xs text-green-600">All systems operational</p>
            <p className="text-xs text-green-600">Security protocols active</p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
