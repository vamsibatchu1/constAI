"use client"

import * as React from "react"
import { useEffect, useRef, useState } from "react"
import { useOnboarding, Message } from "../onboarding-context"
import { AgentMessage } from "./agent-message"
import { UserMessage } from "./user-message"
import { useLoadingActionManager } from "./loading-action-manager"

function MessageWithLoading({ message }: { message: Message }) {
  const [displayMessage, setDisplayMessage] = useState(message)

  // If message has loading actions, manage their state
  const managedActions = message.loadingActions
    ? useLoadingActionManager(
        message.loadingActions.map((a) => ({ action: a.action, target: a.target })),
        2000
      )
    : null

  useEffect(() => {
    if (managedActions) {
      setDisplayMessage((prev) => ({
        ...prev,
        loadingActions: managedActions,
      }))
    }
  }, [managedActions])

  return message.type === "agent" ? (
    <AgentMessage message={displayMessage} />
  ) : (
    <UserMessage message={displayMessage} />
  )
}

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
        {chatHistory.map((message) => (
          <MessageWithLoading key={message.id} message={message} />
        ))}
      </div>
    </div>
  )
}

