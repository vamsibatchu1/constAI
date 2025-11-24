"use client"

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, AlertTriangle, Lightbulb, Info, Loader2 } from "lucide-react"
import { Message, MessageAction, useOnboarding } from "../onboarding-context"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { LoadingAction } from "./loading-action"

interface AgentMessageProps {
  message: Message
}

export function AgentMessage({ message }: AgentMessageProps) {
  const { addMessage } = useOnboarding()
  
  const handleActionClick = (action: MessageAction) => {
    if (action.onClick) {
      action.onClick()
      // If action needs to add a message, do it here
      if (message.id === "welcome" && action.label === "Yes, let's start!") {
        addMessage({
          type: "agent",
          content: "Great! Let's start with your procurement log.\n\nThis is the foundation - it lists all materials you'll need for the project.\n\n📄 Upload your document:\n• XER or XML format\n• From P6, MS Project, or Excel\n• Max 20MB\n\nNot sure what this is?\n[Download sample]",
          variant: "info",
        })
      } else if (message.id === "welcome" && action.label === "Tell me more") {
        addMessage({
          type: "agent",
          content: "I'll help you set up your project in 4 simple steps:\n\n1. Procurement Log - Your material inventory\n2. Schedule - Project timeline\n3. Submittals - Approval workflows\n4. Review - Final activation\n\nThis usually takes 10-15 minutes. Ready to begin?",
          variant: "info",
        })
      }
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
    <div className="flex-1 space-y-2">
      {/* Loading actions */}
      {message.loadingActions && message.loadingActions.length > 0 && (
        <div className="space-y-1">
          {message.loadingActions.map((action, index) => (
            <LoadingAction
              key={index}
              action={action.action}
              target={action.target}
              isComplete={action.isComplete}
            />
          ))}
        </div>
      )}

      {/* Content container (file, code, etc.) */}
      {message.contentContainer && (
        <div className="my-2">
          {message.contentContainer}
        </div>
      )}

      {/* Response text outside card */}
      {message.content && (
        <div className="whitespace-pre-wrap text-sm text-[#1e293b]">{message.content}</div>
      )}
      
      {/* Card only for structured information */}
      {hasStructuredContent && (
        <Card className={cn("!p-4 shadow-none gap-0", variantStyles[message.variant || "default"])}>
          <CardContent className="p-0">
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
                {message.checklist.map((item) => (
                  <div key={item.id} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={item.completed}
                      readOnly
                      className="h-4 w-4 rounded border-gray-300"
                    />
                    <span
                      className={cn(
                        "text-sm",
                        item.completed ? "text-gray-500 line-through" : "text-[#1e293b]"
                      )}
                    >
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
            {message.preview && <div className="mt-4">{message.preview}</div>}
            {message.actions && message.actions.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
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

