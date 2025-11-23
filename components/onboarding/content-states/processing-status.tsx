"use client"

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Check, Loader2, Pause } from "lucide-react"
import { useOnboarding } from "../onboarding-context"
import { Badge } from "@/components/ui/badge"

interface ProcessingStatusProps {
  file?: File
  type: "procurement" | "schedule"
}

export function ProcessingStatus({ file, type }: ProcessingStatusProps) {
  const { state } = useOnboarding()
  const { processingProgress, isProcessing } = state

  const fileName = file?.name || "document.xlsx"
  const fileSize = file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : "12.6 MB"
  const timestamp = "12.6.2025"

  return (
    <div className="space-y-6">
      <Card className="w-full max-w-md">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#10b981] text-white">
              <FileText className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="font-medium text-[#1e293b]">{fileName}</p>
                <Badge variant="outline" className="bg-[#d1fae5] text-[#10b981] border-[#10b981]">
                  <Check className="mr-1 h-3 w-3" />
                  Uploaded
                </Badge>
              </div>
              <p className="mt-1 text-sm text-gray-500">{timestamp}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Loader2 className="h-5 w-5 animate-spin text-[#3b82f6]" />
          <span className="font-medium text-[#1e293b]">Generating...</span>
          <Button variant="ghost" size="icon" className="ml-auto h-8 w-8">
            <Pause className="h-4 w-4" />
          </Button>
        </div>

        <Card>
          <CardContent className="p-4">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-gray-600">Analyzing document structure...</span>
              <span className="font-medium text-[#1e293b]">{processingProgress}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full bg-[#3b82f6] transition-all duration-300"
                style={{ width: `${processingProgress}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-gray-700">
            <Check className="h-4 w-4 text-[#10b981]" />
            <span>Read specification: 145 pages</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <Check className="h-4 w-4 text-[#10b981]" />
            <span>Found: Hub Tampa project</span>
          </div>
          {processingProgress > 30 && (
            <div className="flex items-center gap-2 text-gray-700">
              <Loader2 className="h-4 w-4 animate-spin text-[#3b82f6]" />
              <span>Extracting Division 03 (Concrete)...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

