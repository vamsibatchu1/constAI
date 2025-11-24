"use client"

import * as React from "react"
import { LoadingActionData } from "../onboarding-context"

export function useLoadingActionManager(
  initialActions: Omit<LoadingActionData, "isComplete">[],
  duration: number = 2000
) {
  const [actions, setActions] = React.useState<LoadingActionData[]>(
    initialActions.map((action) => ({ ...action, isComplete: false }))
  )

  React.useEffect(() => {
    const actionCount = initialActions.length
    const timers: NodeJS.Timeout[] = []
    
    initialActions.forEach((_, index) => {
      const timer = setTimeout(() => {
        setActions((prev) => {
          const updated = [...prev]
          if (updated[index]) {
            updated[index] = { ...updated[index], isComplete: true }
          }
          return updated
        })
      }, duration * (index + 1))
      timers.push(timer)
    })

    return () => {
      timers.forEach((timer) => clearTimeout(timer))
    }
  }, [duration, initialActions.length])

  return actions
}

