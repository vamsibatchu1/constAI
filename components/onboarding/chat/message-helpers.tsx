"use client"

import * as React from "react"
import { ContentContainer, ContentContainerProps } from "./content-container"
import { LoadingActionData } from "../onboarding-context"

/**
 * Helper function to create a message with loading actions and content container
 * 
 * @example
 * addMessageWithAction({
 *   content: "I've analyzed the file",
 *   loadingActions: [
 *     { action: "reading", target: "procurement-log.xlsx" }
 *   ],
 *   contentContainer: <ContentContainer type="file" name="procurement-log.xlsx" extension="xlsx" size="2.4 MB" />
 * })
 */
export function createMessageWithAction(
  content: string,
  loadingActions?: Omit<LoadingActionData, "isComplete">[],
  contentContainer?: React.ReactNode
) {
  return {
    type: "agent" as const,
    content,
    loadingActions: loadingActions?.map((action) => ({
      ...action,
      isComplete: false,
    })),
    contentContainer,
  }
}

