"use client"

import * as React from "react"
import { TopNav } from "./top-nav"
import { ProgressHeader } from "./progress-header"
import { ContentArea } from "./content-area"

export function LeftPanel() {
  return (
    <div className="flex w-[70%] flex-col overflow-hidden border-r border-border">
      <TopNav />
      <ProgressHeader />
      <ContentArea />
    </div>
  )
}

