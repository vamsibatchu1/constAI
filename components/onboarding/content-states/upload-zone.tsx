"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { FileText, Download, Upload, AlertTriangle } from "lucide-react"
import { useOnboarding, Material } from "../onboarding-context"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ContentContainer } from "../chat/content-container"

interface UploadZoneProps {
  step: 1 | 2 | 3
}

export function UploadZone({ step }: UploadZoneProps) {
  const { uploadFile, setProcessing, addMessage, addMaterials } = useOnboarding()
  const [isDragging, setIsDragging] = React.useState(false)
  const [isCollapsed, setIsCollapsed] = React.useState(true)
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  const handleFileSelect = (file: File) => {
    const fileType = step === 1 ? "procurement" : "schedule"
    uploadFile(fileType, file)

    // Simulate processing
    setProcessing(true, 0)
    
    // Get file extension
    const fileName = file.name
    const fileExtension = fileName.split('.').pop()?.toLowerCase() || 'file'
    const fileSize = `${(file.size / 1024 / 1024).toFixed(2)} MB`
    
    // Add message with loading action and content container
    addMessage({
      type: "agent",
      content: `I've analyzed your ${fileType === "procurement" ? "procurement log" : "schedule"}.`,
      loadingActions: [
        { action: "reading", target: fileName },
        { action: "extracting", target: "materials" },
      ],
      contentContainer: (
        <ContentContainer
          type="file"
          name={fileName}
          extension={fileExtension}
          size={fileSize}
        />
      ),
    })

    // Simulate progress
    let progress = 0
    const interval = setInterval(() => {
      progress += 10
      setProcessing(true, progress)
      if (progress >= 100) {
        clearInterval(interval)
        setTimeout(() => {
          setProcessing(false, 0)
          // Add extracted materials
          if (fileType === "procurement") {
            const mockMaterials = generateMockMaterials()
            addMaterials(mockMaterials)
            addMessage({
              type: "agent",
              content: `✓ Done! Found ${mockMaterials.length} materials.\n\nQuick Preview:\n• L10 ducting (30 units)\n• L20 ducting (30 units)\n• ...and ${mockMaterials.length - 2} more`,
              variant: "success",
              actions: [
                {
                  label: "Yes, import",
                  onClick: () => {},
                  variant: "primary",
                },
                {
                  label: "Let me edit",
                  onClick: () => {},
                  variant: "secondary",
                },
              ],
            })
          }
        }, 500)
      }
    }, 300)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleBrowse = () => {
    fileInputRef.current?.click()
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const stepConfig = {
    1: {
      title: "Let's Add Procurement Log",
      subtitle: "Foundation that powers all material tracking and ordering",
      fileTypes: ".XER or .XML",
      maxSize: "Up to 20MB",
      icon: <FileText className="h-24 w-24 text-[#fbbf24]" />,
    },
    2: {
      title: "Upload Your Project Schedule",
      subtitle: "Timeline that helps predict material needs",
      fileTypes: ".XER or .XML",
      maxSize: "Up to 20MB",
      icon: <FileText className="h-24 w-24 text-[#fbbf24]" />,
    },
    3: {
      title: "Connect Submittal System",
      subtitle: "Approval workflows for quality control",
      fileTypes: "Connect to Procore, Google Drive, or upload files",
      maxSize: "Multiple files supported",
      icon: <FileText className="h-24 w-24 text-[#fbbf24]" />,
    },
  }

  const config = stepConfig[step]

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-[#1e293b]">{config.title}</h3>
        <p className="mt-2 text-gray-600">{config.subtitle}</p>
      </div>

      <Card
        className={`relative mx-auto w-full max-w-lg border-2 border-dashed transition-colors ${
          isDragging ? "border-[#10b981] bg-[#d1fae5]" : "border-gray-300 bg-white"
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <CardContent className="flex flex-col items-center justify-center p-12 text-center">
          <div className="mb-4 flex items-center gap-2">
            {config.icon}
            <Badge variant="warning" className="ml-2">
              <AlertTriangle className="h-3 w-3" />
              XML
            </Badge>
          </div>
          <p className="mb-2 text-lg font-medium text-gray-700">
            Drag and drop your {step === 1 ? "Procurement log" : step === 2 ? "Schedule" : "Submittal"} file here
          </p>
          <p className="mb-6 text-sm text-gray-500">
            {config.fileTypes} | {config.maxSize}
          </p>
          <div className="flex gap-4">
            <Button variant="link" className="text-[#1e293b]">
              <Download className="mr-2 h-4 w-4" />
              Download sample
            </Button>
            <Button onClick={handleBrowse} className="bg-[#fbbf24] text-[#1e293b] hover:bg-[#f59e0b]">
              <Upload className="mr-2 h-4 w-4" />
              Browse
            </Button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept={step === 3 ? "*" : ".xer,.xml"}
            onChange={handleFileInputChange}
          />
        </CardContent>
      </Card>

      <Collapsible open={!isCollapsed} onOpenChange={setIsCollapsed}>
        <Card className="border-l-4 border-l-[#fbbf24] bg-[#fef3c7]">
          <CollapsibleTrigger asChild>
            <CardContent className="flex cursor-pointer items-center justify-between p-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-[#f59e0b]" />
                <span className="font-medium text-[#1e293b]">Why this matters?</span>
              </div>
              <span className="text-sm text-gray-600">{isCollapsed ? "▼" : "▲"}</span>
            </CardContent>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <p className="text-sm text-gray-700">
                {step === 1 &&
                  "Your Procurement Log activates material tracking, enables automated ordering, and provides real-time inventory visibility across your project."}
                {step === 2 &&
                  "Your schedule helps predict material needs by phase, alerts you about long-lead items, and suggests optimal delivery timing."}
                {step === 3 &&
                  "Submittal workflows ensure quality control, track approvals, and maintain compliance throughout construction."}
              </p>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      <div className="flex justify-end gap-3">
        <Button variant="outline">Skip for now</Button>
        <Button className="bg-[#fbbf24] text-[#1e293b] hover:bg-[#f59e0b]" disabled>
          Next →
        </Button>
      </div>
    </div>
  )
}

function Badge({ children, variant = "default", className }: { children: React.ReactNode; variant?: "default" | "warning"; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
        variant === "warning" ? "bg-yellow-100 text-yellow-800" : "bg-gray-100 text-gray-800"
      } ${className}`}
    >
      {children}
    </span>
  )
}

function generateMockMaterials(): Material[] {
  return [
    {
      id: "1",
      materialNumber: "",
      name: "L10 duct",
      description: "L10 ducting",
      unit: "30",
      quantity: 30,
      csiDivision: "03",
    },
    {
      id: "2",
      materialNumber: "hvc-015",
      name: "L20 duct",
      description: "L20 ducting",
      unit: "30",
      quantity: 30,
      csiDivision: "03",
    },
    {
      id: "3",
      materialNumber: "hvc-015",
      name: "L30 duct",
      description: "L30 ducting",
      unit: "30",
      quantity: 30,
      csiDivision: "03",
    },
    {
      id: "4",
      materialNumber: "hvc-016",
      name: "Buffer Tanks",
      description: "HVAC Buffer Tanks",
      unit: "3",
      quantity: 3,
      csiDivision: "15",
    },
    {
      id: "5",
      materialNumber: "fw-001",
      name: "Fire Water Tank",
      description: "Fire Water Tank/Pumps",
      unit: "3",
      quantity: 3,
      csiDivision: "15",
    },
  ]
}

