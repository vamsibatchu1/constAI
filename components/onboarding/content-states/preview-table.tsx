"use client"

import * as React from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ChevronDown, ChevronRight, Maximize2, Edit } from "lucide-react"
import { Material, useOnboarding } from "../onboarding-context"
import { Badge } from "@/components/ui/badge"
import { Loader2, Pause } from "lucide-react"

interface PreviewTableProps {
  materials: Material[]
  type: "procurement" | "schedule"
}

export function PreviewTable({ materials, type }: PreviewTableProps) {
  const [expandedDivisions, setExpandedDivisions] = React.useState<Set<string>>(new Set(["03"]))
  const { state, addMessage, markStepComplete, updateProgress, setCurrentStep } = useOnboarding()

  const materialsByDivision = React.useMemo(() => {
    const grouped: Record<string, Material[]> = {}
    materials.forEach((material) => {
      if (!grouped[material.csiDivision]) {
        grouped[material.csiDivision] = []
      }
      grouped[material.csiDivision].push(material)
    })
    return grouped
  }, [materials])

  const toggleDivision = (division: string) => {
    setExpandedDivisions((prev) => {
      const next = new Set(prev)
      if (next.has(division)) {
        next.delete(division)
      } else {
        next.add(division)
      }
      return next
    })
  }

  const handleImport = () => {
    addMessage({
      type: "agent",
      content: `🎉 Success! ${materials.length} materials imported to inventory.`,
      variant: "success",
    })
    markStepComplete(1)
    updateProgress(25)
    setCurrentStep(2)
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <h3 className="text-xl font-bold text-[#1e293b]">Preview: Procurement Log</h3>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon">
              <Maximize2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <Edit className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(materialsByDivision).map(([division, divisionMaterials]) => {
              const isExpanded = expandedDivisions.has(division)
              return (
                <div key={division} className="border rounded-lg overflow-hidden">
                  <button
                    onClick={() => toggleDivision(division)}
                    className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4 text-gray-600" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-gray-600" />
                      )}
                      <span className="font-semibold text-[#1e293b]">CSI Division: #{division}</span>
                      <Badge variant="secondary">{divisionMaterials.length} items</Badge>
                    </div>
                  </button>
                  {isExpanded && (
                    <div className="border-t">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="w-12">#</TableHead>
                            <TableHead>Mat. #</TableHead>
                            <TableHead>Mat. Name</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead className="w-20">Unit</TableHead>
                            <TableHead className="w-20">Qty</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {divisionMaterials.map((material, index) => (
                            <TableRow key={material.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                              <TableCell className="font-medium">{index + 1}</TableCell>
                              <TableCell>
                                {material.materialNumber || (
                                  <span className="text-gray-400 italic">Missing</span>
                                )}
                              </TableCell>
                              <TableCell className="font-medium">{material.name}</TableCell>
                              <TableCell className="text-gray-600">{material.description}</TableCell>
                              <TableCell>{material.unit}</TableCell>
                              <TableCell>{material.quantity}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {state.isProcessing && (
            <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Generating... Still finding materials...</span>
              <Button variant="ghost" size="icon" className="ml-auto h-6 w-6">
                <Pause className="h-3 w-3" />
              </Button>
            </div>
          )}

          <div className="mt-6 flex justify-end gap-3">
            <Button variant="outline">Cancel</Button>
            <Button onClick={handleImport} className="bg-[#fbbf24] text-[#1e293b] hover:bg-[#f59e0b]">
              Import →
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

