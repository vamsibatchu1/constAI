"use client"

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { useOnboarding } from "../onboarding-context"

export function SuccessScreen() {
  const { state } = useOnboarding()
  const materialCount = state.extractedData.materials.length

  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-12">
      <div className="flex h-32 w-32 items-center justify-center rounded-full bg-[#d1fae5]">
        <Check className="h-16 w-16 text-[#10b981]" />
      </div>
      <div className="text-center">
        <h2 className="text-3xl font-bold text-[#1e293b]">✓ Success!</h2>
        <p className="mt-4 text-lg text-gray-600">
          {materialCount} materials imported to inventory
        </p>
      </div>
      <Card className="w-full max-w-md">
        <CardContent className="p-6">
          <p className="mb-4 text-center font-medium text-[#1e293b]">
            What would you like to do next?
          </p>
          <div className="space-y-3">
            <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4 hover:bg-gray-50">
              <input type="radio" name="next-action" className="h-4 w-4" />
              <span>Link materials to schedule</span>
            </label>
            <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4 hover:bg-gray-50">
              <input type="radio" name="next-action" className="h-4 w-4" />
              <span>Assign suppliers (77 materials)</span>
            </label>
            <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4 hover:bg-gray-50">
              <input type="radio" name="next-action" className="h-4 w-4" />
              <span>Add lead times</span>
            </label>
            <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4 hover:bg-gray-50">
              <input type="radio" name="next-action" className="h-4 w-4" />
              <span>Go to inventory</span>
            </label>
          </div>
        </CardContent>
      </Card>
      <div className="flex gap-3">
        <Button variant="outline">Continue onboarding</Button>
        <Button className="bg-[#fbbf24] text-[#1e293b] hover:bg-[#f59e0b]">
          View inventory
        </Button>
      </div>
    </div>
  )
}

