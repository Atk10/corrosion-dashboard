"use client"

import { useEffect, useRef } from "react"
import { getHealthColor } from "@/lib/health-status"
import type { Pipeline } from "@/lib/types"

interface MapContainerProps {
  pipelines: Pipeline[]
  selectedPipeline: string | null
  onSelectPipeline: (id: string) => void
}

// Saudi Arabia cities with actual coordinates (lat, lng)
const SAUDI_CITIES = [
  { id: "PIPELINE-001", name: "Riyadh", lat: 24.7136, lng: 46.6753, pipelines: 12 },
  { id: "PIPELINE-002", name: "Dammam", lat: 26.4305, lng: 50.1136, pipelines: 8 },
  { id: "PIPELINE-003", name: "Jeddah", lat: 21.5433, lng: 39.1728, pipelines: 5 },
  { id: "PIPELINE-004", name: "Khobar", lat: 26.1551, lng: 50.2047, pipelines: 6 },
  { id: "PIPELINE-005", name: "Yanbu", lat: 24.0889, lng: 38.0711, pipelines: 7 },
  { id: "PIPELINE-006", name: "Jubail", lat: 27.0089, lng: 49.6486, pipelines: 9 },
]

export function MapContainer({ pipelines, selectedPipeline, onSelectPipeline }: MapContainerProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const leafletMapRef = useRef<any>(null)
  const markersRef = useRef<Map<string, any>>(new Map())

  useEffect(() => {
    if (typeof window === "undefined") return

    const initMap = async () => {
      if (leafletMapRef.current) return

      const L = (await import("leaflet")).default

      // Import Leaflet CSS
      const link = document.createElement("link")
      link.rel = "stylesheet"
      link.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"
      document.head.appendChild(link)

      if (!mapRef.current) return

      const map = L.map(mapRef.current).setView([23.8859, 45.0792], 5)

      L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
        attribution: "&copy; OpenStreetMap contributors &copy; CARTO",
        subdomains: "abcd",
        maxZoom: 20,
      }).addTo(map)

      leafletMapRef.current = map

      // Add pipeline markers
      SAUDI_CITIES.forEach((city) => {
        const pipeline = pipelines.find((p) => p.id === city.id)
        const healthColor = pipeline ? getHealthColor(pipeline.metalLossRisk) : "bg-slate-500"
        const color = getMarkerColor(healthColor)

        const marker = L.circleMarker([city.lat, city.lng], {
          radius: selectedPipeline === city.id ? 12 : 8,
          fillColor: color,
          color: selectedPipeline === city.id ? "#fff" : color,
          weight: selectedPipeline === city.id ? 2 : 1,
          opacity: 1,
          fillOpacity: 0.8,
        })
          .bindPopup(`<strong>${city.name}</strong><br/>Pipelines: ${city.pipelines}`)
          .on("click", () => onSelectPipeline(city.id))
          .addTo(map)

        markersRef.current.set(city.id, marker)
      })
    }

    initMap()

    return () => {
      if (leafletMapRef.current) {
        leafletMapRef.current.remove()
        leafletMapRef.current = null
        markersRef.current.clear()
      }
    }
  }, [])

  return (
    <div className="relative w-full h-full bg-slate-900 overflow-hidden">
      <div ref={mapRef} className="w-full h-full" style={{ minHeight: "100%" }} />

      {/* Controls */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        <button
          onClick={() => {
            if (leafletMapRef.current) leafletMapRef.current.zoomIn()
          }}
          className="px-3 py-2 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity text-sm font-semibold"
        >
          +
        </button>
        <button
          onClick={() => {
            if (leafletMapRef.current) leafletMapRef.current.zoomOut()
          }}
          className="px-3 py-2 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity text-sm font-semibold"
        >
          −
        </button>
        <button
          onClick={() => {
            if (leafletMapRef.current) leafletMapRef.current.setView([23.8859, 45.0792], 5)
          }}
          className="px-3 py-2 bg-muted text-muted-foreground rounded-lg hover:opacity-90 transition-opacity text-sm font-semibold"
        >
          Reset
        </button>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-card/95 backdrop-blur-sm p-3 rounded-lg border border-border text-xs space-y-2 max-w-xs">
        <div className="font-semibold text-foreground mb-2">Health Status</div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-muted-foreground">0-20: Healthy</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="text-muted-foreground">20-40: Moderate</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-orange-500" />
          <span className="text-muted-foreground">40-60: Degrading</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span className="text-muted-foreground">60-80: Severe</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-900" />
          <span className="text-muted-foreground">{">80"}: Critical</span>
        </div>
      </div>
    </div>
  )
}

function getMarkerColor(colorClass: string): string {
  const colorMap: Record<string, string> = {
    "green-500": "#22c55e",
    "yellow-500": "#eab308",
    "orange-500": "#f97316",
    "red-500": "#ef4444",
    "red-900": "#7f1d1d",
    "slate-500": "#64748b",
  }

  for (const [key, value] of Object.entries(colorMap)) {
    if (colorClass.includes(key)) return value
  }
  return "#64748b"
}
