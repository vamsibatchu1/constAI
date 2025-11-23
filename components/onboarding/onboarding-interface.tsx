"use client"

import * as React from "react"
import { LeftPanel } from "./left-panel"
import { RightPanel } from "./right-panel"
import { OnboardingProvider, useOnboarding } from "./onboarding-context"

function OnboardingInterfaceContent() {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <LeftPanel />
      <RightPanel />
    </div>
  )
}

export function OnboardingInterface() {
  return (
    <OnboardingProvider>
      <OnboardingInterfaceContent />
    </OnboardingProvider>
  )
}

