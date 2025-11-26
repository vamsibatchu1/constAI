"use client"

import * as React from "react"
import { Loader2, Check, FileText, Search, Download, Upload, Code } from "lucide-react"
import { cn } from "@/lib/utils"

export type ActionType = "reading" | "extracting" | "updating" | "browsing" | "downloading" | "uploading"

interface LoadingActionProps {
  action: ActionType
  target: string
  isComplete?: boolean
}

const iconMap: Record<ActionType, React.ComponentType<{ className?: string }>> = {
  reading: FileText,
  extracting: Code,
  updating: FileText,
  browsing: Search,
  downloading: Download,
  uploading: Upload,
}

const actionTextMap: Record<ActionType, { loading: string; complete: string }> = {
  reading: { loading: "Reading", complete: "Read" },
  extracting: { loading: "Analyzing your document and extracting", complete: "Analyzed and extracted" },
  updating: { loading: "Updating", complete: "Updated" },
  browsing: { loading: "Browsing", complete: "Browsed" },
  downloading: { loading: "Downloading", complete: "Downloaded" },
  uploading: { loading: "Uploading", complete: "Uploaded" },
}

export function LoadingAction({ action, target, isComplete = false }: LoadingActionProps) {
  const Icon = iconMap[action]
  const textMap = actionTextMap[action]
  const text = isComplete ? textMap.complete : textMap.loading

  return (
    <div className="flex items-center gap-3 py-1">
      <div className="flex h-5 w-5 shrink-0 items-center justify-center">
        {isComplete ? (
          <Check className="h-5 w-5 text-[#10b981]" />
        ) : action === "extracting" ? (
          <Loader2 className="h-5 w-5 text-black animate-spin" />
        ) : (
          <Icon className="h-5 w-5 text-black" />
        )}
      </div>
      <span className={`text-sm text-[#1e293b] ${!isComplete ? "animate-pulse" : ""}`}>
        {text} {target}
      </span>
    </div>
  )
}

