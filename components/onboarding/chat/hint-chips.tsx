"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface HintChip {
  id: string
  label: string
  prompt: string
}

const hintChips: HintChip[] = [
  { id: "1", label: "Upload procurement log", prompt: "How do I upload a procurement log?" },
  { id: "2", label: "View materials", prompt: "Show me all materials" },
  { id: "3", label: "Check schedule", prompt: "What's on the schedule this week?" },
  { id: "4", label: "Add supplier", prompt: "How do I add a new supplier?" },
  { id: "5", label: "Link materials", prompt: "Link materials to schedule activities" },
  { id: "6", label: "Export data", prompt: "Export materials list" },
  { id: "7", label: "Set lead times", prompt: "Update material lead times" },
  { id: "8", label: "View reports", prompt: "Show project reports" },
]

interface HintChipsProps {
  onSelect: (prompt: string) => void
}

export function HintChips({ onSelect }: HintChipsProps) {
  const scrollRef = React.useRef<HTMLDivElement>(null)

  const handleChipClick = (prompt: string) => {
    onSelect(prompt)
  }

  return (
    <div className="relative">
      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto px-4 py-2 scrollbar-hide"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {hintChips.map((chip) => (
          <button
            key={chip.id}
            onClick={() => handleChipClick(chip.prompt)}
            className={cn(
              "flex items-center gap-1.5 shrink-0 px-3 py-1.5 rounded-[12px]",
              "bg-gray-100 hover:bg-gray-200 text-sm text-[#1e293b]",
              "transition-colors whitespace-nowrap",
              "border border-transparent hover:border-gray-300"
            )}
          >
            <span>{chip.label}</span>
            <ChevronRight className="h-3 w-3 text-gray-500" />
          </button>
        ))}
      </div>
    </div>
  )
}

