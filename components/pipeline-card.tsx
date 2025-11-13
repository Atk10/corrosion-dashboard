"use client"

import { Card } from "@/components/ui/card"
import { getHealthStatus, getHealthColor } from "@/lib/health-status"
import type { Pipeline } from "@/lib/types"

interface PipelineCardProps {
  pipeline: Pipeline
  isSelected: boolean
  onSelect: (id: string) => void
}

export function PipelineCard({ pipeline, isSelected, onSelect }: PipelineCardProps) {
  const health = getHealthStatus(pipeline.metalLossRisk)
  const healthColor = getHealthColor(pipeline.metalLossRisk)

  return (
    <Card
      onClick={() => onSelect(pipeline.id)}
      className={`p-4 cursor-pointer transition-all ${isSelected ? "ring-2 ring-accent" : "hover:shadow-md"}`}
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold text-foreground text-sm">{pipeline.name}</h3>
          <p className="text-xs text-muted-foreground">{pipeline.location}</p>
        </div>
        <div className={`w-3 h-3 rounded-full ${healthColor}`} />
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-muted-foreground">Metal Loss Risk</span>
          <span className="font-semibold text-foreground">{pipeline.metalLossRisk}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-1.5">
          <div
            className={`h-1.5 rounded-full transition-all ${healthColor}`}
            style={{ width: `${Math.min(pipeline.metalLossRisk, 100)}%` }}
          />
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-border">
        <div className="flex justify-between text-xs">
          <span className="text-muted-foreground">Status</span>
          <span className={`font-semibold ${healthColor.replace("bg-", "text-")}`}>{health}</span>
        </div>
      </div>
    </Card>
  )
}
