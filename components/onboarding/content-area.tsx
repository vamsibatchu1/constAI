"use client"

import * as React from "react"
import { useOnboarding } from "./onboarding-context"
import { UploadZone } from "./content-states/upload-zone"
import { ProcessingStatus } from "./content-states/processing-status"
import { PreviewTable } from "./content-states/preview-table"
import { SuccessScreen } from "./content-states/success-screen"

export function ContentArea() {
  const { state } = useOnboarding()
  const { currentStep, isProcessing, extractedData, files } = state

  const renderContent = () => {
    // Step 1: Procurement Log
    if (currentStep === 1) {
      if (isProcessing || (files.procurement && extractedData.materials.length === 0)) {
        return <ProcessingStatus file={files.procurement} type="procurement" />
      }
      if (extractedData.materials.length > 0) {
        return <PreviewTable materials={extractedData.materials} type="procurement" />
      }
      return <UploadZone step={1} />
    }

    // Step 2: Schedule
    if (currentStep === 2) {
      if (isProcessing) {
        return <ProcessingStatus file={files.schedule} type="schedule" />
      }
      if (extractedData.activities.length > 0) {
        return <PreviewTable materials={extractedData.materials} type="schedule" />
      }
      return <UploadZone step={2} />
    }

    // Step 3: Submittals
    if (currentStep === 3) {
      return <UploadZone step={3} />
    }

    // Step 4: Review
    if (currentStep === 4) {
      return <SuccessScreen />
    }

    return <UploadZone step={1} />
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-8">
      <div className="mx-auto max-w-4xl">{renderContent()}</div>
    </div>
  )
}

