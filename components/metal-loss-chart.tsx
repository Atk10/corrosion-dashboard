"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface MetalLossTrendProps {
  data: Array<{ year: number; value: number }>
  pipelineName: string
}

export function MetalLossTrend({ data, pipelineName }: MetalLossTrendProps) {
  const chartData = data.map((item) => ({
    year: item.year,
    training: item.year <= 2020 ? item.value : null,
    predicted: item.year > 2020 ? item.value : null,
  }))

  return (
    <Card className="p-3 bg-card border-border">
      <CardHeader className="p-0 mb-3">
        <CardTitle className="text-sm">Metal Loss Trend</CardTitle>
        <CardDescription className="text-xs">Training data (2018-2020) vs AI predictions (2021-2025)</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="year" tick={{ fontSize: 12, fill: "white" }} stroke="white" />
              <YAxis
                label={{ value: "Metal Loss (%)", angle: -90, position: "insideLeft", fill: "white" }}
                stroke="white"
                tick={{ fill: "white" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "6px",
                }}
                formatter={(value: number | null) => (value !== null ? `${value}%` : "N/A")}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="training"
                stroke="white"
                name="Training Data (2018-2020)"
                dot={{ r: 4, fill: "white" }}
                connectNulls
                isAnimationActive={false}
              />
              <Line
                type="monotone"
                dataKey="predicted"
                stroke="white"
                name="AI Predicted (2021-2025)"
                dot={{ r: 4, fill: "white" }}
                strokeDasharray="5 5"
                connectNulls
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-3 flex gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-[hsl(var(--chart-1))]" />
            <span className="text-muted-foreground">Training (2018-2020)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-[hsl(var(--chart-3))] opacity-50" style={{ borderTop: "2px dashed" }} />
            <span className="text-muted-foreground">Predicted (2021-2025)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
