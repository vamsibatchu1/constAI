"use client"

import * as React from "react"
import { useOnboarding } from "./onboarding-context"
import { Check } from "lucide-react"

const steps = [
  { number: 1, label: "Procurement Log" },
  { number: 2, label: "Schedule" },
  { number: 3, label: "Submittals" },
  { number: 4, label: "Review" },
]

export function ProgressHeader() {
  const { state } = useOnboarding()
  const { currentStep, progress, completedSteps } = state

  return (
    <div className="border-b bg-white px-6 py-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = completedSteps.includes(step.number)
          const isCurrent = currentStep === step.number
          const isPast = step.number < currentStep

          return (
            <React.Fragment key={step.number}>
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors ${
                    isCompleted
                      ? "border-[#10b981] bg-[#10b981] text-white"
                      : isCurrent
                        ? "border-[#fbbf24] bg-[#fbbf24] text-[#1e293b]"
                        : "border-gray-300 bg-white text-gray-400"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <span className="text-sm font-semibold">{step.number}</span>
                  )}
                </div>
                <span
                  className={`mt-2 text-xs font-medium ${
                    isCompleted || isCurrent ? "text-[#1e293b]" : "text-gray-400"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`h-0.5 flex-1 transition-colors ${
                    isPast || isCompleted ? "bg-[#10b981]" : "bg-gray-200"
                  }`}
                />
              )}
            </React.Fragment>
          )
        })}
      </div>
      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#1e293b]">
            {currentStep === 1 && "Let's Add Procurement Log to Get Started"}
            {currentStep === 2 && "Upload Your Project Schedule"}
            {currentStep === 3 && "Connect Submittal System"}
            {currentStep === 4 && "Review & Activate Project"}
          </h2>
          <span className="text-sm font-medium text-gray-600">{Math.round(progress)}%</span>
        </div>
        <p className="mb-3 text-sm text-gray-600">
          {currentStep === 1 && "Foundation that powers all material tracking and ordering"}
          {currentStep === 2 && "Timeline that helps predict material needs"}
          {currentStep === 3 && "Approval workflows for quality control"}
          {currentStep === 4 && "Final review before going live"}
        </p>
        <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full bg-[#fbbf24] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}

