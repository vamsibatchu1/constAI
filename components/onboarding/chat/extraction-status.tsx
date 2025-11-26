"use client"

import * as React from "react"
import { Loader2, Check, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface DivisionItem {
  id: string
  label: string
  count: number
}

interface ExtractionStatusProps {
  divisions: DivisionItem[]
  showAnalyzingText?: boolean
  onComplete?: () => void
}

export function ExtractionStatus({ divisions, showAnalyzingText = true, onComplete }: ExtractionStatusProps) {
  const [completedItems, setCompletedItems] = React.useState<Set<string>>(new Set())
  const [allComplete, setAllComplete] = React.useState(false)

  React.useEffect(() => {
    // Start completing items one by one after 4-5 seconds
    const timers: NodeJS.Timeout[] = []
    
    divisions.forEach((division, index) => {
      const delay = 4500 + (index * 1000) // Start at 4.5s, then each item 1s apart
      const timer = setTimeout(() => {
        setCompletedItems((prev) => {
          const next = new Set(prev)
          next.add(division.id)
          
          // Check if all are complete
          if (next.size === divisions.length) {
            setAllComplete(true)
            if (onComplete) {
              onComplete()
            }
          }
          
          return next
        })
      }, delay)
      timers.push(timer)
    })

    return () => {
      timers.forEach((timer) => clearTimeout(timer))
    }
  }, [divisions, onComplete])

  return (
    <div className="space-y-2">
      {showAnalyzingText && (
        <div className="flex items-center gap-2">
          <Loader2 className="h-4 w-4 animate-spin text-black" />
          <span className="text-sm text-[#1e293b]">Analyzing your document...</span>
        </div>
      )}

      <Card className="!p-4 shadow-none gap-0 bg-white inline-flex flex-col">
        <CardContent className="p-0">
          <div className="space-y-2">
            {divisions.map((division, index) => {
              const isCompleted = completedItems.has(division.id)
              const isProcessing = index < 4 && !isCompleted
              const isWaiting = index >= 4 && !isCompleted

              return (
                <div key={division.id} className="flex items-center gap-3 py-1">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center">
                    {isCompleted ? (
                      <Check className="h-5 w-5 text-[#10b981]" />
                    ) : isProcessing ? (
                      <Loader2 className="h-5 w-5 animate-spin text-black" />
                    ) : (
                      <Clock className="h-5 w-5 text-gray-400" />
                    )}
                  </div>
                  <span className={cn(
                    "text-sm",
                    isCompleted ? "text-[#1e293b]" : isWaiting ? "text-gray-500" : "text-[#1e293b]"
                  )}>
                    {division.count} materials in {division.label}
                  </span>
                </div>
              )
            })}
          </div>

          {allComplete && (
            <div className="pt-4 mt-2">
              <Button
                variant="default"
                size="sm"
                className="bg-[#fbbf24] text-[#1e293b] hover:bg-[#f59e0b]"
              >
                View full materials table →
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

