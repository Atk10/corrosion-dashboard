"use client"

import { useMemo, useState } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { getPipelineData } from "@/lib/pipeline-data"
import { getHealthStatus, getHealthColor, getHealthTextColor } from "@/lib/health-status"
import { MetalLossTrend } from "./metal-loss-chart"

interface PipelineDetailsPanelProps {
  pipelineId: string | null
  year: number
  onYearChange: (year: number) => void
  onOpenChart?: () => void
}

const AVAILABLE_YEARS = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]

export function PipelineDetailsPanel({ pipelineId, year, onYearChange }: PipelineDetailsPanelProps) {
  const pipelines = useMemo(() => getPipelineData(year), [year])
  const [expandedJoint, setExpandedJoint] = useState<number | null>(null)

  const selectedPipeline = pipelineId ? pipelines.find((p) => p.id === pipelineId) : null

  if (!selectedPipeline) {
    return (
      <div className="flex-1 p-4 flex items-center justify-center">
        <p className="text-sm text-muted-foreground">Select a pipeline to view details</p>
      </div>
    )
  }

  const health = getHealthStatus(selectedPipeline.metalLossRisk)
  const healthColor = getHealthColor(selectedPipeline.metalLossRisk)
  const textColor = getHealthTextColor(selectedPipeline.metalLossRisk)

  return (
    <ScrollArea className="flex-1">
      <div className="p-4 space-y-4">
        {/* Year Selector */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-muted-foreground">Historical Year</label>
          <div className="grid grid-cols-4 gap-2">
            {AVAILABLE_YEARS.map((y) => (
              <Button
                key={y}
                variant={year === y ? "default" : "outline"}
                size="sm"
                onClick={() => onYearChange(y)}
                className="text-xs"
              >
                {y}
              </Button>
            ))}
          </div>
        </div>

        {/* Pipeline Header */}
        <Card className="p-3 bg-card border-border">
          <div className="space-y-2">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-foreground">{selectedPipeline.name}</h3>
                <p className="text-xs text-muted-foreground">{selectedPipeline.location}</p>
              </div>
              <div className={`px-2 py-1 rounded text-xs font-semibold ${healthColor} text-white`}>{health}</div>
            </div>
          </div>
        </Card>

        {/* Metal Loss Trend Chart */}
        <MetalLossTrend data={selectedPipeline.historicalMetalLoss} pipelineName={selectedPipeline.name} />

        {/* Key Metrics Row */}
        <div className="grid grid-cols-2 gap-2">
          <Card className="p-3 bg-card border-border space-y-2">
            <span className="text-xs text-muted-foreground block">Metal Loss Risk</span>
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-lg text-foreground">{selectedPipeline.metalLossRisk}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${healthColor}`}
                style={{ width: `${Math.min(selectedPipeline.metalLossRisk, 100)}%` }}
              />
            </div>
          </Card>
          <Card className="p-3 bg-card border-border">
            <span className="text-xs text-muted-foreground block mb-2">Total Joints</span>
            <span className="font-bold text-lg text-foreground">{selectedPipeline.joints.length}</span>
          </Card>
        </div>

        {/* Corrective Response */}
        <Card className={`p-3 border-border ${healthColor} bg-opacity-20`}>
          <h4 className={`text-xs font-semibold ${textColor} mb-2`}>Corrective Response</h4>
          <p className={`text-xs ${textColor} leading-relaxed mb-3`}>{selectedPipeline.correctiveResponse}</p>

          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-black/10">
            <div className="p-2 rounded bg-black/10">
              <span className={`text-xs ${textColor} block`}>Cost Savings</span>
              <span className={`font-bold ${textColor}`}>${(selectedPipeline.costSavings / 1000).toFixed(1)}K</span>
            </div>
            <div className="p-2 rounded bg-black/10">
              <span className={`text-xs ${textColor} block`}>CO2 Reduced</span>
              <span className={`font-bold ${textColor}`}>{selectedPipeline.co2Reduction} MT</span>
            </div>
          </div>
        </Card>

        {/* Joint Details */}
        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-foreground px-3">Joint-wise Metal Loss</h4>
          {selectedPipeline.joints.map((joint, idx) => {
            const jointHealth = getHealthStatus(joint.metalLoss)
            const jointColor = getHealthColor(joint.metalLoss)
            const jointTextColor = getHealthTextColor(joint.metalLoss)
            const isExpanded = expandedJoint === idx

            return (
              <Card
                key={idx}
                className="p-2 bg-card border-border cursor-pointer hover:border-accent transition-colors"
                onClick={() => setExpandedJoint(isExpanded ? null : idx)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-foreground">{joint.name}</span>
                      <div className={`w-2 h-2 rounded-full ${jointColor}`} />
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full ${jointColor}`}
                        style={{ width: `${Math.min(joint.metalLoss, 100)}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-foreground ml-2 min-w-fit">{joint.metalLoss}%</span>
                </div>

                {isExpanded && (
                  <div className="mt-2 pt-2 border-t border-border/50 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Status</span>
                      <span className={`font-semibold ${jointColor.replace("bg-", "text-")}`}>{jointHealth}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Thickness</span>
                      <span className="font-semibold text-foreground">{joint.thickness} mm</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Diameter</span>
                      <span className="font-semibold text-foreground">{joint.diameter} in</span>
                    </div>
                    <div className="bg-muted/30 p-2 rounded mt-2">
                      <p className="text-xs text-muted-foreground mb-2">
                        <span className="font-semibold">Corrective Action:</span> {joint.correctiveResponse}
                      </p>
                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-black/10">
                        <div className="text-xs">
                          <span className={`text-muted-foreground block text-[11px] ${jointTextColor}`}>
                            Cost Savings
                          </span>
                          <span className={`font-semibold ${jointTextColor}`}>
                            ${(joint.costSavings / 1000).toFixed(1)}K
                          </span>
                        </div>
                        <div className="text-xs">
                          <span className={`text-muted-foreground block text-[11px] ${jointTextColor}`}>
                            CO2 Reduced
                          </span>
                          <span className={`font-semibold ${jointTextColor}`}>{joint.co2Reduction} MT</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      </div>
    </ScrollArea>
  )
}
