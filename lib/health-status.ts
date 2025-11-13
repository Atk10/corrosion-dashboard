export function getHealthStatus(riskPercentage: number): string {
  if (riskPercentage <= 20) return "Healthy"
  if (riskPercentage <= 40) return "Moderate"
  if (riskPercentage <= 60) return "Degrading"
  if (riskPercentage <= 80) return "Severe"
  return "Critical"
}

export function getHealthColor(riskPercentage: number): string {
  if (riskPercentage <= 20) return "bg-green-500"
  if (riskPercentage <= 40) return "bg-yellow-500"
  if (riskPercentage <= 60) return "bg-orange-500"
  if (riskPercentage <= 80) return "bg-red-500"
  return "bg-red-900"
}

export function getHealthTextColor(riskPercentage: number): string {
  if (riskPercentage <= 20) return "text-green-950"
  if (riskPercentage <= 40) return "text-yellow-950"
  if (riskPercentage <= 60) return "text-orange-950"
  if (riskPercentage <= 80) return "text-red-50"
  return "text-red-50"
}
