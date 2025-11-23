"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bell, HelpCircle, ChevronDown, Building2 } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function TopNav() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-[#1e293b] px-6">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fbbf24] text-[#1e293b]">
            <Building2 className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold text-white">KRANE</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-white/80">
          <span>Brigade Group</span>
          <ChevronDown className="h-4 w-4" />
          <span>Brigade Homes</span>
          <ChevronDown className="h-4 w-4" />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="text-white/80 hover:text-white hover:bg-white/10">
              English
              <ChevronDown className="ml-1 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>English</DropdownMenuItem>
            <DropdownMenuItem>Spanish</DropdownMenuItem>
            <DropdownMenuItem>French</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button variant="ghost" size="icon" className="text-white/80 hover:text-white hover:bg-white/10">
          <HelpCircle className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-white/80 hover:text-white hover:bg-white/10">
          <Bell className="h-5 w-5" />
        </Button>
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-[#fbbf24] text-[#1e293b]">S</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}

