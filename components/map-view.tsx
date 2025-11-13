"use client"

import { useCallback } from "react"
import { MapContainer } from "./map-container"
import { getPipelineData } from "@/lib/pipeline-data"

interface MapViewProps {
  onSelectPipeline: (id: string) => void
  selectedPipeline: string | null
}

export function MapView({ onSelectPipeline, selectedPipeline }: MapViewProps) {
  const pipelines = getPipelineData(2024)

  const handleCityClick = useCallback(
    (pipelineId: string) => {
      onSelectPipeline(pipelineId)
    },
    [onSelectPipeline],
  )

  return (
    <div className="w-full h-full">
      <MapContainer pipelines={pipelines} selectedPipeline={selectedPipeline} onSelectPipeline={handleCityClick} />
    </div>
  )
}
