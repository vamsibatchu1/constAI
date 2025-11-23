"use client"

import * as React from "react"
import { useEffect, useRef } from "react"
import { useOnboarding } from "../onboarding-context"
import { AgentMessage } from "./agent-message"
import { UserMessage } from "./user-message"

export function MessageList() {
  const { state } = useOnboarding()
  const { chatHistory } = state
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [chatHistory])

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto bg-white px-4 py-4">
      <div className="space-y-4">
        {chatHistory.map((message) =>
          message.type === "agent" ? (
            <AgentMessage key={message.id} message={message} />
          ) : (
            <UserMessage key={message.id} message={message} />
          )
        )}
      </div>
    </div>
  )
}

