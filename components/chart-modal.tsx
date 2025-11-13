"use client"

import { useMemo } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { getPipelineData } from "@/lib/pipeline-data"
import { getHealthStatus, getHealthColor } from "@/lib/health-status"
import { MetalLossTrend } from "./metal-loss-chart"

interface ChartModalProps {
  pipelineId: string | null
  year: number
  onYearChange: (year: number) => void
  onClose: () => void
}

const AVAILABLE_YEARS = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]

export function ChartModal({ pipelineId, year, onYearChange, onClose }: ChartModalProps) {
  const pipelines = useMemo(() => getPipelineData(year), [year])
  const selectedPipeline = pipelineId ? pipelines.find((p) => p.id === pipelineId) : null

  if (!selectedPipeline) {
    return null
  }

  const health = getHealthStatus(selectedPipeline.metalLossRisk)
  const healthColor = getHealthColor(selectedPipeline.metalLossRisk)

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">{selectedPipeline.name} - Metal Loss Trend</h2>
            <p className="text-xs text-muted-foreground">{selectedPipeline.location}</p>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-4">
            {/* Year Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-muted-foreground">Historical Year</label>
              <div className="grid grid-cols-8 gap-2 w-fit">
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

            {/* Large Chart */}
            <div className="h-96 w-full">
              <MetalLossTrend data={selectedPipeline.historicalMetalLoss} pipelineName={selectedPipeline.name} />
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-2">
              <Card className="p-3 bg-background border-border space-y-2">
                <span className="text-xs text-muted-foreground block">Metal Loss Risk</span>
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-xl text-foreground">{selectedPipeline.metalLossRisk}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${healthColor}`}
                    style={{ width: `${Math.min(selectedPipeline.metalLossRisk, 100)}%` }}
                  />
                </div>
              </Card>
              <Card className="p-3 bg-background border-border">
                <span className="text-xs text-muted-foreground block mb-2">Total Joints</span>
                <span className="font-bold text-xl text-foreground">{selectedPipeline.joints.length}</span>
              </Card>
            </div>

            {/* Corrective Response */}
            <Card className="p-3 bg-background border-border">
              <h4 className="text-xs font-semibold text-foreground mb-2">Corrective Response</h4>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                {selectedPipeline.correctiveResponse}
              </p>

              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-border">
                <div className="bg-muted/50 p-2 rounded">
                  <span className="text-xs text-muted-foreground block">Cost Savings</span>
                  <span className="font-bold text-foreground">
                    ${(selectedPipeline.costSavings / 1000).toFixed(1)}K
                  </span>
                </div>
                <div className="bg-muted/50 p-2 rounded">
                  <span className="text-xs text-muted-foreground block">CO2 Reduced</span>
                  <span className="font-bold text-foreground">{selectedPipeline.co2Reduction} MT</span>
                </div>
              </div>
            </Card>
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
