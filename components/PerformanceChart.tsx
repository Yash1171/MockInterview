"use client"

import type React from "react"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { PerformanceMetrics } from "@/utils/performanceAnalyzer"

interface PerformanceChartProps {
  metrics: PerformanceMetrics[]
}

const PerformanceChart: React.FC<PerformanceChartProps> = ({ metrics }) => {
  if (metrics.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Performance Analysis</CardTitle>
          <CardDescription>No recordings to analyze yet</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Overall Score Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Trend</CardTitle>
          <CardDescription>Your overall score across all questions</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={metrics}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="questionNumber"
                label={{ value: "Question #", position: "insideBottomRight", offset: -5 }}
              />
              <YAxis label={{ value: "Score", angle: -90, position: "insideLeft" }} domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="overallScore" stroke="#8b5cf6" strokeWidth={2} name="Overall Score" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Detailed Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Performance Metrics</CardTitle>
          <CardDescription>Confidence, Clarity, and Completeness scores</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={metrics}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="questionNumber"
                label={{ value: "Question #", position: "insideBottomRight", offset: -5 }}
              />
              <YAxis label={{ value: "Score", angle: -90, position: "insideLeft" }} domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Bar dataKey="confidence" fill="#3b82f6" name="Confidence" />
              <Bar dataKey="clarity" fill="#10b981" name="Clarity" />
              <Bar dataKey="completeness" fill="#f59e0b" name="Completeness" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}

export default PerformanceChart
