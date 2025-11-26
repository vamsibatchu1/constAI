"use client"

import * as React from "react"

export type OnboardingStep = 1 | 2 | 3 | 4

export interface Material {
  id: string
  materialNumber?: string
  name: string
  description: string
  unit: string
  quantity: number
  csiDivision: string
}

export interface Activity {
  id: string
  name: string
  startDate: string
  endDate: string
  materials: string[]
}

export interface LoadingActionData {
  action: "reading" | "extracting" | "updating" | "browsing" | "downloading" | "uploading"
  target: string
  isComplete: boolean
}

export interface Message {
  id: string
  type: "agent" | "user"
  content: string
  timestamp: Date
  variant?: "default" | "warning" | "success" | "info"
  actions?: MessageAction[]
  preview?: React.ReactNode
  checklist?: ChecklistItem[]
  loadingActions?: LoadingActionData[]
  contentContainer?: React.ReactNode
}

export interface MessageAction {
  label: string
  onClick: () => void
  variant?: "primary" | "secondary"
}

export interface ChecklistItem {
  id: string
  label: string
  completed: boolean
}

interface OnboardingState {
  currentStep: OnboardingStep
  progress: number
  completedSteps: number[]
  files: {
    procurement?: File
    schedule?: File
    submittals?: File[]
  }
  extractedData: {
    materials: Material[]
    activities: Activity[]
  }
  issues: Array<{
    id: string
    type: "warning" | "error"
    message: string
    materials?: string[]
  }>
  chatHistory: Message[]
  isProcessing: boolean
  processingProgress: number
}

interface OnboardingContextType {
  state: OnboardingState
  setCurrentStep: (step: OnboardingStep) => void
  addMessage: (message: Omit<Message, "id" | "timestamp">) => void
  updateProgress: (progress: number) => void
  markStepComplete: (step: number) => void
  setProcessing: (isProcessing: boolean, progress?: number) => void
  addMaterials: (materials: Material[]) => void
  addIssue: (issue: OnboardingState["issues"][0]) => void
  uploadFile: (type: "procurement" | "schedule", file: File) => void
}

const OnboardingContext = React.createContext<OnboardingContextType | undefined>(undefined)

// Welcome message will be created in the provider with proper context

const initialState: OnboardingState = {
  currentStep: 1,
  progress: 0,
  completedSteps: [],
  files: {},
  extractedData: {
    materials: [],
    activities: [],
  },
  issues: [],
  chatHistory: [],
  isProcessing: false,
  processingProgress: 0,
}

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<OnboardingState>(() => {
    // Create welcome message - actions will be set up after context is available
    const welcomeMsg: Message = {
      id: "welcome",
      type: "agent" as const,
      content: "👋 Welcome! I'm KAI, your construction assistant.\n\nI'll guide you through setting up \"Brigade Homes\" step by step.\n\nReady to begin?",
      timestamp: new Date(),
      actions: [
        {
          label: "Yes, let's start!",
          onClick: () => {},
          variant: "primary" as const,
        },
        {
          label: "Tell me more",
          onClick: () => {},
          variant: "secondary" as const,
        },
      ],
      checklist: [
        { id: "1", label: "Set up procurement log", completed: false },
        { id: "2", label: "Upload project schedule", completed: false },
        { id: "3", label: "Connect submittal system", completed: false },
        { id: "4", label: "Review & activate", completed: false },
      ],
    }
    return {
      ...initialState,
      chatHistory: [welcomeMsg],
    }
  })

  const setCurrentStep = React.useCallback((step: OnboardingStep) => {
    setState((prev) => ({ ...prev, currentStep: step }))
  }, [])

  const addMessage = React.useCallback((message: Omit<Message, "id" | "timestamp">) => {
    const newMessage: Message = {
      ...message,
      id: Math.random().toString(36).substring(7),
      timestamp: new Date(),
      // Update action onClick handlers to use current context
      actions: message.actions?.map((action) => ({
        ...action,
        onClick: () => {
          action.onClick()
          // Re-add message with updated context if needed
        },
      })),
    }
    setState((prev) => ({
      ...prev,
      chatHistory: [...prev.chatHistory, newMessage],
    }))
  }, [])

  const updateProgress = React.useCallback((progress: number) => {
    setState((prev) => ({ ...prev, progress: Math.min(100, Math.max(0, progress)) }))
  }, [])

  const markStepComplete = React.useCallback((step: number) => {
    setState((prev) => ({
      ...prev,
      completedSteps: [...prev.completedSteps, step],
      progress: Math.max(prev.progress, (step / 4) * 100),
    }))
  }, [])

  const setProcessing = React.useCallback((isProcessing: boolean, progress = 0) => {
    setState((prev) => ({
      ...prev,
      isProcessing,
      processingProgress: progress,
    }))
  }, [])

  const addMaterials = React.useCallback((materials: Material[]) => {
    setState((prev) => ({
      ...prev,
      extractedData: {
        ...prev.extractedData,
        materials: [...prev.extractedData.materials, ...materials],
      },
    }))
  }, [])

  const addIssue = React.useCallback((issue: OnboardingState["issues"][0]) => {
    setState((prev) => ({
      ...prev,
      issues: [...prev.issues, issue],
    }))
  }, [])

  const uploadFile = React.useCallback((type: "procurement" | "schedule", file: File) => {
    setState((prev) => ({
      ...prev,
      files: {
        ...prev.files,
        [type]: file,
      },
    }))
  }, [])

  const value = React.useMemo(
    () => ({
      state,
      setCurrentStep,
      addMessage,
      updateProgress,
      markStepComplete,
      setProcessing,
      addMaterials,
      addIssue,
      uploadFile,
    }),
    [state, setCurrentStep, addMessage, updateProgress, markStepComplete, setProcessing, addMaterials, addIssue, uploadFile]
  )

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>
}

export function useOnboarding() {
  const context = React.useContext(OnboardingContext)
  if (!context) {
    throw new Error("useOnboarding must be used within OnboardingProvider")
  }
  return context
}

