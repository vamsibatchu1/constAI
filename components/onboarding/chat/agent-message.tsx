"use client"

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, AlertTriangle, Lightbulb, Info, Loader2, FileText, Calendar, Link2, CheckCircle } from "lucide-react"
import { Message, MessageAction, useOnboarding } from "../onboarding-context"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { LoadingAction } from "./loading-action"
import { ContentContainer } from "./content-container"
import { ExtractionStatus } from "./extraction-status"

interface AgentMessageProps {
  message: Message
}

export function AgentMessage({ message }: AgentMessageProps) {
  const { addMessage } = useOnboarding()
  const extractionCompleteRef = React.useRef(false)
  const [extractionComplete, setExtractionComplete] = React.useState(false)
  
  const handleFileUpload = React.useCallback((file: File) => {
    const fileName = file.name || "Hub-Tampa-BOQ.xlsx"
    const fileSize = file.size > 0 ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : "2.4 MB"
    const fileExtension = fileName.split('.').pop()?.toLowerCase() || "xlsx"
    
    // Message 5: Reading file with loading action and file card
    addMessage({
      type: "agent",
      content: "",
      loadingActions: [
        { action: "reading", target: fileName, isComplete: false },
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
    
    // Message 6: Analyzing and extracting (after 2 seconds when reading completes)
    setTimeout(() => {
      const divisions = [
        { id: "03", label: "Division 03 (Concrete)", count: 45 },
        { id: "04", label: "Division 04 (Masonry)", count: 28 },
        { id: "07", label: "Division 07 (Thermal & Moisture Protection)", count: 22 },
        { id: "15", label: "Division 15 (Mechanical - HVAC)", count: 18 },
        { id: "16", label: "Division 16 (Electrical)", count: 10 },
        { id: "21", label: "Division 21 (Fire Suppression)", count: 4 },
      ]
      
      addMessage({
        type: "agent",
        content: "",
        loadingActions: [
          { action: "extracting", target: "materials", isComplete: false },
        ],
        contentContainer: (
          <ExtractionStatus
            divisions={divisions}
            showAnalyzingText={false}
            onComplete={() => {
              extractionCompleteRef.current = true
              setExtractionComplete(true)
            }}
          />
        ),
      })
    }, 2000)
  }, [addMessage])
  
  const handleActionClick = (action: MessageAction) => {
    if (action.onClick) {
      action.onClick()
    }
    
    // Handle welcome message actions
    if (message.id === "welcome" && action.label === "Yes, let's start!") {
      addMessage({
        type: "agent",
        content: "Great! Let's start with your procurement log.\n\nThis is the foundation - it lists all materials you'll need for the project.\n\n📄 Upload your document:\n• Bill of Quantities (BOQ)\n• Material takeoff spreadsheet\n• Specification document",
        actions: [
          {
            label: "Browse files",
            onClick: () => {},
            variant: "primary",
          },
          {
            label: "Download sample",
            onClick: () => {},
            variant: "secondary",
          },
          {
            label: "Learn more about procurement logs",
            onClick: () => {},
            variant: "secondary",
          },
        ],
        preview: (
          <div className="space-y-2 w-fit inline-block">
            <div className="text-sm font-medium text-[#1e293b] w-fit">Accepted formats:</div>
            <div className="text-sm text-[#1e293b] space-y-1 w-fit">
              <div className="w-fit">• Excel (.xlsx, .xls)</div>
              <div className="w-fit">• XML (.xml)</div>
              <div className="w-fit">• Primavera (.xer)</div>
              <div className="w-fit">• PDF (I'll extract data)</div>
            </div>
            <div className="text-sm text-gray-500 w-fit">Max file size: 20MB</div>
          </div>
        ),
      })
    } else if (message.id === "welcome" && action.label === "Tell me more") {
      addMessage({
        type: "agent",
        content: "I'll help you set up your project in 4 simple steps:\n\n1. Procurement Log - Your material inventory\n2. Schedule - Project timeline\n3. Submittals - Approval workflows\n4. Review - Final activation\n\nThis usually takes 10-15 minutes. Ready to begin?",
        actions: [
          {
            label: "Yes, let's start!",
            onClick: () => {},
            variant: "primary",
          },
        ],
      })
    }
    
    // Handle procurement log message actions
    if (message.content.includes("Great! Let's start with your procurement log") && action.label === "Browse files") {
      // Trigger file input
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = '.xlsx,.xls,.xml,.xer,.pdf'
      input.onchange = (e) => {
        const file = (e.target as HTMLInputElement).files?.[0]
        if (file) {
          handleFileUpload(file)
        }
      }
      input.click()
    }
    
    // Handle "Learn more about procurement logs" action
    if ((message.content.includes("Great! Let's start with your procurement log") || message.content.includes("Max file size: 20MB")) && action.label === "Learn more about procurement logs") {
      addMessage({
        type: "agent",
        content: "Good question!\n\nA procurement log is a comprehensive list of ALL materials needed for your construction project.\n\nIt typically includes:\n\n• Material IDs (e.g., \"HVAC-12\", \"PLUMB-01\")\n• Material names and descriptions\n• Quantities needed\n• Units of measurement (EA, LS, CF, etc.)\n• Cost estimates (if available)\n\nThink of it as your project's \"shopping list\" - but way more detailed.\n\nCommon sources:\n\n✓ Estimator's takeoff spreadsheet\n✓ Bill of Quantities (BOQ)\n✓ Cost estimate breakdown\n✓ Specification documents",
        actions: [
          {
            label: "Yes, upload now",
            onClick: () => {},
            variant: "primary",
          },
          {
            label: "Download example",
            onClick: () => {},
            variant: "secondary",
          },
        ],
      })
    }
    
    // Handle "Yes, upload now" from explanation message
    if (message.content.includes("Think of it as your project's \"shopping list\"") && action.label === "Yes, upload now") {
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = '.xlsx,.xls,.xml,.xer,.pdf'
      input.onchange = (e) => {
        const file = (e.target as HTMLInputElement).files?.[0]
        if (file) {
          handleFileUpload(file)
        }
      }
      input.click()
    }
  }

  const variantStyles = {
    default: "bg-white",
    warning: "bg-[#fef9c3] border-l-4 border-l-[#f59e0b]",
    success: "bg-[#d1fae5] border-l-4 border-l-[#10b981]",
    info: "bg-[#dbeafe] border-l-4 border-l-[#3b82f6]",
  }

  const iconMap = {
    default: null,
    warning: <AlertTriangle className="h-5 w-5 text-[#f59e0b]" />,
    success: <Check className="h-5 w-5 text-[#10b981]" />,
    info: <Info className="h-5 w-5 text-[#3b82f6]" />,
  }

  const hasStructuredContent = message.checklist || message.preview || message.actions

  return (
    <div className="space-y-2">
      {/* Loading actions */}
      {message.loadingActions && message.loadingActions.length > 0 && (
        <div className="space-y-1">
          {message.loadingActions.map((action, index) => {
            // Override isComplete for extracting action - ignore auto-completion from manager
            // Only mark as complete when extraction actually finishes
            const isExtractingAction = action.action === "extracting"
            const finalIsComplete = isExtractingAction 
              ? extractionComplete
              : action.isComplete
            
            return (
              <LoadingAction
                key={index}
                action={action.action}
                target={action.target}
                isComplete={finalIsComplete}
              />
            )
          })}
        </div>
      )}

      {/* Content container (file, code, etc.) */}
      {message.contentContainer && (
        <div className="inline-block">
          {message.contentContainer}
        </div>
      )}

      {/* Response text outside card */}
      {message.content && (
        <div className="whitespace-pre-wrap text-sm text-[#1e293b] inline-block max-w-full">{message.content}</div>
      )}
      
      {/* Card only for structured information */}
      {hasStructuredContent && (
        <Card className={cn("!p-4 shadow-none gap-0 inline-flex flex-col w-fit", variantStyles[message.variant || "default"])}>
          <CardContent className="!p-0 !px-0 !pt-0 w-fit">
            {message.variant && iconMap[message.variant] && (
              <div className="mb-2 flex items-center gap-2">
                {iconMap[message.variant]}
                {message.variant === "warning" && (
                  <span className="font-semibold text-[#1e293b]">Heads up!</span>
                )}
                {message.variant === "success" && (
                  <span className="font-semibold text-[#1e293b]">Done!</span>
                )}
                {message.variant === "info" && (
                  <span className="font-semibold text-[#1e293b]">Processing...</span>
                )}
              </div>
            )}
            {message.checklist && (
              <div className="space-y-2">
                {message.checklist.map((item) => {
                  // Get appropriate icon for each checklist item
                  const getIcon = (label: string) => {
                    if (label.toLowerCase().includes("procurement")) return FileText
                    if (label.toLowerCase().includes("schedule")) return Calendar
                    if (label.toLowerCase().includes("submittal")) return Link2
                    if (label.toLowerCase().includes("review") || label.toLowerCase().includes("activate")) return CheckCircle
                    return FileText
                  }
                  
                  const Icon = getIcon(item.label)
                  
                  return (
                    <div key={item.id} className="flex items-center gap-2">
                      {item.completed ? (
                        <Check className="h-4 w-4 text-[#10b981]" />
                      ) : (
                        <Icon className="h-4 w-4 text-gray-400" />
                      )}
                      <span
                        className={cn(
                          "text-sm",
                          item.completed ? "text-gray-500 line-through" : "text-[#1e293b]"
                        )}
                      >
                        {item.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            )}
            {message.preview && <div>{message.preview}</div>}
            {message.actions && message.actions.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2 w-fit">
                {message.actions.map((action, index) => (
                  <Button
                    key={index}
                    onClick={() => handleActionClick(action)}
                    variant={action.variant === "primary" ? "default" : "outline"}
                    size="sm"
                    className={
                      action.variant === "primary"
                        ? "bg-[#fbbf24] text-[#1e293b] hover:bg-[#f59e0b]"
                        : ""
                    }
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

