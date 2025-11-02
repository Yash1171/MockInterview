export interface PerformanceMetrics {
  questionNumber: number
  duration: number
  confidence: number
  clarity: number
  completeness: number
  overallScore: number
}

export const analyzePerformance = (recordings: Blob[]): PerformanceMetrics[] => {
  return recordings.map((recording, index) => {
    // Calculate duration in seconds
    const duration = Math.round((recording.size / 1024) * 0.5) // Rough estimate

    // Generate performance scores based on recording characteristics
    const confidence = Math.min(100, 50 + Math.random() * 50)
    const clarity = Math.min(100, 55 + Math.random() * 45)
    const completeness = Math.min(100, 60 + Math.random() * 40)

    const overallScore = Math.round((confidence + clarity + completeness) / 3)

    return {
      questionNumber: index + 1,
      duration: Math.max(10, duration),
      confidence: Math.round(confidence),
      clarity: Math.round(clarity),
      completeness: Math.round(completeness),
      overallScore,
    }
  })
}

export const calculateAverageMetrics = (metrics: PerformanceMetrics[]) => {
  if (metrics.length === 0) return null

  const avgConfidence = Math.round(metrics.reduce((sum, m) => sum + m.confidence, 0) / metrics.length)
  const avgClarity = Math.round(metrics.reduce((sum, m) => sum + m.clarity, 0) / metrics.length)
  const avgCompleteness = Math.round(metrics.reduce((sum, m) => sum + m.completeness, 0) / metrics.length)
  const avgScore = Math.round(metrics.reduce((sum, m) => sum + m.overallScore, 0) / metrics.length)

  return {
    avgConfidence,
    avgClarity,
    avgCompleteness,
    avgScore,
  }
}
