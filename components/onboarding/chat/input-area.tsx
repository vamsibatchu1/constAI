"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Paperclip, Link2, AtSign, Mic, Send, Sparkles } from "lucide-react"
import { useOnboarding } from "../onboarding-context"
import { ContentContainer } from "./content-container"
import { ExtractionStatus } from "./extraction-status"
import { SlashCommandMenu } from "./slash-command-menu"
import { HintChips } from "./hint-chips"

export function InputArea() {
  const [input, setInput] = React.useState("")
  const [showSlashMenu, setShowSlashMenu] = React.useState(false)
  const { addMessage } = useOnboarding()
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)
  const containerRef = React.useRef<HTMLDivElement>(null)
  
  // File upload handler that mimics the agent message file upload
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
              // Optional: Add completion message or action
            }}
          />
        ),
      })
    }, 2000)
  }, [addMessage])

  const handleDemo = () => {
    // Demo: Show loading actions and content container
    addMessage({
      type: "agent",
      content: "I've analyzed the file and extracted the materials.",
      loadingActions: [
        { action: "reading", target: "procurement-log.xlsx", isComplete: false },
        { action: "extracting", target: "materials", isComplete: false },
      ],
      contentContainer: (
        <ContentContainer
          type="file"
          name="procurement-log.xlsx"
          extension="xlsx"
          size="2.4 MB"
        />
      ),
    })
  }

  const handleSend = () => {
    if (input.trim()) {
      const userMessage = input.trim()
      addMessage({
        type: "user",
        content: userMessage,
      })
      setInput("")
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto"
      }
      
      // Handle specific user questions
      if (userMessage.toLowerCase().includes("what's a procurement log") || 
          userMessage.toLowerCase().includes("what is a procurement log")) {
        // Message 4: KAI explains
        setTimeout(() => {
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
        }, 500)
      }
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value
    setInput(value)

    // Check if user typed "/" at the start or after whitespace
    const lastChar = value[value.length - 1]
    const beforeLastChar = value[value.length - 2]

    if (lastChar === "/" && (!beforeLastChar || beforeLastChar === " " || beforeLastChar === "\n")) {
      // Show slash menu
      setShowSlashMenu(true)
    } else if (showSlashMenu && value.length > 0 && !value.endsWith("/")) {
      // Hide menu if user continues typing
      setShowSlashMenu(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      if (showSlashMenu) {
        setShowSlashMenu(false)
      }
      handleSend()
    } else if (e.key === "Escape" && showSlashMenu) {
      setShowSlashMenu(false)
    }
  }

  const handleSlashCommandSelect = (category: string, subItem?: string) => {
    const command = subItem ? `${category}/${subItem}` : category
    const currentInput = input.replace(/\/$/, "")
    setInput(`${currentInput}${command} `)
    setShowSlashMenu(false)
    textareaRef.current?.focus()
  }

  const handleHintSelect = (prompt: string) => {
    setInput(prompt)
    setShowSlashMenu(false)
    textareaRef.current?.focus()
    // Optionally auto-send, or let user edit first
    // handleSend()
  }

  React.useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      const scrollHeight = textareaRef.current.scrollHeight
      const maxHeight = 72 // 3 lines * ~24px per line
      textareaRef.current.style.height = `${Math.min(scrollHeight, maxHeight)}px`
    }
  }, [input])

  // Close menu when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        showSlashMenu &&
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setShowSlashMenu(false)
      }
    }

    if (showSlashMenu) {
      document.addEventListener("mousedown", handleClickOutside)
      return () => {
        document.removeEventListener("mousedown", handleClickOutside)
      }
    }
  }, [showSlashMenu])

  return (
    <div className="bg-white relative" ref={containerRef}>
      <HintChips onSelect={handleHintSelect} onFileUpload={handleFileUpload} />
      <div className="p-4">
        <div className="p-4 rounded-xl border border-gray-300 relative">
        <Textarea
          ref={textareaRef}
          value={input}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything or Type / for actions..."
          className="min-h-[48px] max-h-[72px] resize-none border-0 focus:ring-0 focus-visible:ring-0 shadow-none overflow-y-auto"
          rows={1}
        />
        {showSlashMenu && (
          <div className="absolute bottom-full left-4 mb-2 z-50">
            <SlashCommandMenu
              onSelect={handleSlashCommandSelect}
              onClose={() => setShowSlashMenu(false)}
            />
          </div>
        )}
        <div className="mt-2 flex items-center justify-between">
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={handleDemo}
              title="Demo: Test loading actions"
            >
              <Sparkles className="h-4 w-4" />
            </Button>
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
    </div>
  )
}

