"use client"

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { FileText, Code, Image, File } from "lucide-react"
import { cn } from "@/lib/utils"

export type ContentType = "file" | "code" | "image" | "generic"

interface FileContent {
  type: "file"
  name: string
  size?: string
  extension?: string
  thumbnail?: string
}

interface CodeContent {
  type: "code"
  language: string
  filename: string
  code: string
  changes?: { added: number; removed: number }
}

interface ImageContent {
  type: "image"
  src: string
  alt: string
}

interface GenericContent {
  type: "generic"
  title: string
  description?: string
  icon?: React.ReactNode
}

export type ContentContainerProps = FileContent | CodeContent | ImageContent | GenericContent

const getFileIcon = (extension?: string) => {
  if (!extension) return FileText
  const ext = extension.toLowerCase()
  if (["pdf", "doc", "docx", "txt"].includes(ext)) return FileText
  if (["jpg", "jpeg", "png", "gif", "svg"].includes(ext)) return Image
  return File
}

export function ContentContainer(props: ContentContainerProps) {
  if (props.type === "file") {
    const FileIcon = getFileIcon(props.extension)
    const extension = props.extension?.toUpperCase() || "FILE"
    
    return (
      <Card className="!p-4 shadow-none gap-0 border border-gray-200 bg-gray-50 inline-flex flex-col">
        <CardContent className="p-0">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-gray-200">
              <FileIcon className="h-5 w-5 text-gray-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#1e293b] truncate">{props.name}</p>
              {props.size && (
                <p className="text-xs text-gray-500">{props.size}</p>
              )}
            </div>
            {props.extension && (
              <div className="px-2 py-1 rounded text-xs font-medium bg-gray-200 text-gray-700">
                {extension}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    )
  }

  if (props.type === "code") {
    return (
      <Card className="!p-0 shadow-none gap-0 border border-gray-200 bg-[#1e293b] rounded-lg overflow-hidden">
        <CardContent className="p-0">
          <div className="flex items-center justify-between border-b border-gray-700 px-4 py-2 bg-[#0f172a]">
            <div className="flex items-center gap-2">
              <Code className="h-4 w-4 text-gray-400" />
              <span className="text-sm font-medium text-gray-300">{props.filename}</span>
            </div>
            {props.changes && (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#10b981]">+{props.changes.added}</span>
                <span className="text-[#ef4444]">-{props.changes.removed}</span>
              </div>
            )}
          </div>
          <div className="px-4 py-3 overflow-x-auto">
            <pre className="text-sm text-gray-100">
              <code className="font-mono">{props.code}</code>
            </pre>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (props.type === "image") {
    return (
      <Card className="!p-0 shadow-none gap-0 border border-gray-200">
        <CardContent className="p-0">
          <img src={props.src} alt={props.alt} className="w-full h-auto rounded-lg" />
        </CardContent>
      </Card>
    )
  }

  // Generic content
  return (
    <Card className="!p-4 shadow-none gap-0 border border-gray-200 bg-gray-50">
      <CardContent className="p-0">
        <div className="flex items-center gap-3">
          {props.icon && <div className="flex h-5 w-5 shrink-0">{props.icon}</div>}
          <div className="flex-1">
            <p className="text-sm font-medium text-[#1e293b]">{props.title}</p>
            {props.description && (
              <p className="text-xs text-gray-500 mt-1">{props.description}</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

