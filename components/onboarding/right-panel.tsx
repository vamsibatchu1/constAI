"use client"

import * as React from "react"
import { ChatHeader } from "./chat/chat-header"
import { MessageList } from "./chat/message-list"
import { InputArea } from "./chat/input-area"

export function RightPanel() {
  return (
    <div className="flex w-[30%] min-w-[400px] max-w-[600px] flex-col border-l border-border bg-[#f8fafc]">
      <ChatHeader />
      <MessageList />
      <InputArea />
    </div>
  )
}

