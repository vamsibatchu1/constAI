"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Paperclip, Link2, AtSign, Mic, Send } from "lucide-react"
import { useOnboarding } from "../onboarding-context"

export function InputArea() {
  const [input, setInput] = React.useState("")
  const { addMessage } = useOnboarding()
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)

  const handleSend = () => {
    if (input.trim()) {
      addMessage({
        type: "user",
        content: input.trim(),
      })
      setInput("")
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto"
      }
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  React.useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      const scrollHeight = textareaRef.current.scrollHeight
      const maxHeight = 72 // 3 lines * ~24px per line
      textareaRef.current.style.height = `${Math.min(scrollHeight, maxHeight)}px`
    }
  }, [input])

  return (
    <div className="bg-white p-4">
      <div className="p-4 rounded-2xl border border-gray-300">
        <Textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything or Type / for actions..."
          className="min-h-[48px] max-h-[72px] resize-none border-0 focus:ring-0 focus-visible:ring-0 shadow-none overflow-y-auto"
          rows={1}
        />
        <div className="mt-2 flex items-center justify-between">
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Paperclip className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Link2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <AtSign className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Mic className="h-4 w-4" />
            </Button>
          </div>
          <Button
            onClick={handleSend}
            disabled={!input.trim()}
            size="icon"
            className="h-8 w-8 bg-[#fbbf24] text-[#1e293b] hover:bg-[#f59e0b] disabled:bg-gray-300 disabled:text-gray-500"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}

