"use client"

import { useMemo } from "react"
import { PipelineGrid } from "./pipeline-grid"
import { getPipelineData } from "@/lib/pipeline-data"
import { ScrollArea } from "@/components/ui/scroll-area"

interface DashboardViewProps {
  selectedYear: number
  onSelectPipeline: (id: string) => void
  selectedPipeline: string | null
}

export function DashboardView({ selectedYear, onSelectPipeline, selectedPipeline }: DashboardViewProps) {
  const pipelines = useMemo(() => getPipelineData(selectedYear), [selectedYear])

  return (
    <div className="w-full h-full flex flex-col bg-background">
      <div className="p-4 border-b border-border bg-card">
        <h1 className="text-2xl font-bold text-foreground">Pipeline Network Status</h1>
        <p className="text-sm text-muted-foreground mt-1">Year: {selectedYear}</p>
      </div>
      <ScrollArea className="flex-1">
        <PipelineGrid pipelines={pipelines} selectedPipeline={selectedPipeline} onSelectPipeline={onSelectPipeline} />
      </ScrollArea>
    </div>
  )
}
