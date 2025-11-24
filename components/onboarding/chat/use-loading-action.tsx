"use client"

import * as React from "react"
import { LoadingActionData } from "../onboarding-context"

export function useLoadingAction(
  action: LoadingActionData["action"],
  target: string,
  duration: number = 2000
) {
  const [isComplete, setIsComplete] = React.useState(false)

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsComplete(true)
    }, duration)

    return () => clearTimeout(timer)
  }, [duration])

  return {
    loadingAction: {
      action,
      target,
      isComplete,
    } as LoadingActionData,
  }
}

