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
      <div className="flex max-w-[320px] flex-col items-end">
        <Card className="bg-black text-white shadow-sm !py-0 border-0 w-full rounded-tl-[12px] rounded-tr-[12px] rounded-bl-[12px] rounded-br-0">
          <CardContent className="p-2">
            <div className="whitespace-pre-wrap text-sm break-words">{message.content}</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

