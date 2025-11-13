"use client"

import { PipelineCard } from "./pipeline-card"
import type { Pipeline } from "@/lib/types"

interface PipelineGridProps {
  pipelines: Pipeline[]
  selectedPipeline: string | null
  onSelectPipeline: (id: string) => void
}

export function PipelineGrid({ pipelines, selectedPipeline, onSelectPipeline }: PipelineGridProps) {
  return (
    <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {pipelines.map((pipeline) => (
        <PipelineCard
          key={pipeline.id}
          pipeline={pipeline}
          isSelected={selectedPipeline === pipeline.id}
          onSelect={onSelectPipeline}
        />
      ))}
    </div>
  )
}
