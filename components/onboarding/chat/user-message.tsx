"use client"

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Message } from "../onboarding-context"

interface UserMessageProps {
  message: Message
}

export function UserMessage({ message }: UserMessageProps) {
  return (
    <div className="flex justify-end">
      <div className="flex max-w-[85%] flex-col items-end">
        <Card className="bg-[#3b82f6] text-white shadow-sm">
          <CardContent className="p-3">
            <div className="whitespace-pre-wrap text-sm">{message.content}</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

