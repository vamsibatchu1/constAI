"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

export function ChatHeader() {
  return (
    <header className="flex h-[48px] shrink-0 items-center justify-between border-b bg-white px-4 py-2">
      <div></div>
      <Button variant="ghost" size="icon" className="h-8 w-8">
        <X className="h-4 w-4" />
      </Button>
    </header>
  )
}

