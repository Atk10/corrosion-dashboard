"use client"

import { useState } from "react"
import { MapView } from "@/components/map-view"
import { DashboardView } from "@/components/dashboard-view"
import { PipelineDetailsPanel } from "@/components/pipeline-details-panel"
import { ChartModal } from "@/components/chart-modal"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function Page() {
  const [selectedYear, setSelectedYear] = useState<number>(2024)
  const [selectedPipeline, setSelectedPipeline] = useState<string | null>("PIPELINE-001")
  const [activeTab, setActiveTab] = useState<string>("dashboard")
  const [showChartModal, setShowChartModal] = useState(false)

  return (
    <div className="flex h-screen w-full bg-background">
      {/* Left Panel - Dashboard/Map Tabs */}
      <div className="flex-1 border-r border-border overflow-hidden flex flex-col">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          <TabsList className="w-full rounded-none border-b border-border bg-muted">
            <TabsTrigger value="dashboard" className="flex-1">
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="map" className="flex-1">
              Map View
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="flex-1 overflow-hidden">
            <DashboardView
              selectedYear={selectedYear}
              onSelectPipeline={setSelectedPipeline}
              selectedPipeline={selectedPipeline}
            />
          </TabsContent>

          <TabsContent value="map" className="flex-1 overflow-hidden">
            <MapView onSelectPipeline={setSelectedPipeline} selectedPipeline={selectedPipeline} />
          </TabsContent>
        </Tabs>
      </div>

      {/* Right Panel - Quick Details Sidebar */}
      <div className="w-80 border-l border-border bg-card flex flex-col">
        <div className="p-4 border-b border-border">
          <h2 className="text-lg font-semibold">Quick Details</h2>
        </div>
        <PipelineDetailsPanel
          pipelineId={selectedPipeline}
          year={selectedYear}
          onYearChange={setSelectedYear}
          onOpenChart={() => setShowChartModal(true)}
        />
      </div>

      {/* Chart Modal */}
      {showChartModal && (
        <ChartModal
          pipelineId={selectedPipeline}
          year={selectedYear}
          onYearChange={setSelectedYear}
          onClose={() => setShowChartModal(false)}
        />
      )}
    </div>
  )
}
