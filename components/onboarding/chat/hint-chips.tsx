"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { useOnboarding, Message } from "../onboarding-context"

interface HintChip {
  id: string
  label: string
  prompt: string
  actionType?: "file-upload" | "message" | "custom"
  customAction?: () => void
}

function createChips(state: 1 | 2 | 3, onFileUpload?: (file: File) => void): HintChip[] {
  const handleFileUpload = () => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = ".xlsx,.xls,.xml,.xer,.pdf"
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file && onFileUpload) {
        onFileUpload(file)
      }
    }
    input.click()
  }

  switch (state) {
    case 1:
      return [
        { 
          id: "1", 
          label: "Upload procurement log", 
          prompt: "Upload procurement log",
          actionType: "file-upload",
          customAction: handleFileUpload
        },
        { 
          id: "2", 
          label: "Download sample BOQ", 
          prompt: "Download sample BOQ",
          actionType: "message"
        },
        { 
          id: "3", 
          label: "Tell me more", 
          prompt: "Tell me more",
          actionType: "message"
        },
        { 
          id: "4", 
          label: "Skip onboarding", 
          prompt: "Skip onboarding",
          actionType: "message"
        },
      ]
    case 2:
      return [
        { 
          id: "1", 
          label: "Upload procurement log", 
          prompt: "Upload procurement log",
          actionType: "file-upload",
          customAction: handleFileUpload
        },
        { 
          id: "2", 
          label: "Download sample", 
          prompt: "Download sample",
          actionType: "message"
        },
        { 
          id: "3", 
          label: "What's a BOQ?", 
          prompt: "What's a BOQ?",
          actionType: "message"
        },
        { 
          id: "4", 
          label: "Show file formats", 
          prompt: "Show file formats",
          actionType: "message"
        },
      ]
    case 3:
      return [
        { 
          id: "1", 
          label: "Pause extraction", 
          prompt: "Pause extraction",
          actionType: "message"
        },
        { 
          id: "2", 
          label: "View progress details", 
          prompt: "View progress details",
          actionType: "message"
        },
        { 
          id: "3", 
          label: "What happens next?", 
          prompt: "What happens next?",
          actionType: "message"
        },
      ]
    default:
      return []
  }
}

function determineState(chatHistory: Message[]): 1 | 2 | 3 {
  // Check if file has been uploaded (has loadingActions with "reading" or "extracting")
  const hasFileUpload = chatHistory.some(msg => 
    msg.loadingActions?.some(action => 
      action.action === "reading" || action.action === "extracting"
    ) || msg.contentContainer
  )
  
  if (hasFileUpload) {
    return 3 // File uploaded, extraction in progress
  }
  
  // Check if procurement log has been explained (has message about procurement log with actions)
  const hasProcurementExplanation = chatHistory.some(msg =>
    msg.type === "agent" &&
    (msg.content?.toLowerCase().includes("procurement log") || 
     msg.content?.toLowerCase().includes("procurement")) &&
    msg.actions && msg.actions.length > 0
  )
  
  if (hasProcurementExplanation) {
    return 2 // After explaining procurement log
  }
  
  return 1 // First-time user
}

interface HintChipsProps {
  onSelect: (prompt: string) => void
  onFileUpload?: (file: File) => void
}

export function HintChips({ onSelect, onFileUpload }: HintChipsProps) {
  const { state } = useOnboarding()
  const { chatHistory } = state
  const scrollRef = React.useRef<HTMLDivElement>(null)
  
  const currentState = React.useMemo(() => determineState(chatHistory), [chatHistory])
  const chips = React.useMemo(() => createChips(currentState, onFileUpload), [currentState, onFileUpload])

  const handleChipClick = (chip: HintChip) => {
    if (chip.actionType === "file-upload" && chip.customAction) {
      chip.customAction()
    } else if (chip.actionType === "message") {
      onSelect(chip.prompt)
    } else if (chip.customAction) {
      chip.customAction()
    } else {
      onSelect(chip.prompt)
    }
  }

  if (chips.length === 0) {
    return null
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
        {chips.map((chip) => (
          <button
            key={chip.id}
            onClick={() => handleChipClick(chip)}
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

