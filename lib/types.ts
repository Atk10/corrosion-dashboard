export interface Joint {
  name: string
  metalLoss: number
  thickness: number
  diameter: number
  correctiveResponse: string
  costSavings: number
  co2Reduction: number
}

export interface Pipeline {
  id: string
  name: string
  location: string
  metalLossRisk: number
  joints: Joint[]
  correctiveResponse: string
  costSavings: number
  co2Reduction: number
  historicalMetalLoss: Array<{ year: number; value: number }>
}
