"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { Smile, Frown, Meh } from "lucide-react"

interface EmotionData {
  confidence: number
  emotion: "happy" | "neutral" | "sad" | "unknown"
  timestamp: number
}

const ConfidenceMeter: React.FC<{ isRecording: boolean }> = ({ isRecording }) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [emotionHistory, setEmotionHistory] = useState<EmotionData[]>([])
  const [currentEmotion, setCurrentEmotion] = useState<EmotionData | null>(null)
  const animationRef = useRef<number>()

  useEffect(() => {
    if (!isRecording) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      return
    }

    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 320, height: 240 },
          audio: false,
        })
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }
      } catch (error) {
        console.error("Error accessing camera:", error)
      }
    }

    startCamera()

    // Simulate emotion detection (in production, use face-api.js or ml5.js)
    const detectEmotion = () => {
      const emotions = ["happy", "neutral", "sad"] as const
      const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)]
      const confidence = Math.random() * 100

      const newEmotion: EmotionData = {
        confidence,
        emotion: randomEmotion,
        timestamp: Date.now(),
      }

      setCurrentEmotion(newEmotion)
      setEmotionHistory((prev) => [...prev.slice(-29), newEmotion])

      animationRef.current = requestAnimationFrame(detectEmotion)
    }

    animationRef.current = requestAnimationFrame(detectEmotion)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
        tracks.forEach((track) => track.stop())
      }
    }
  }, [isRecording])

  const getAverageConfidence = () => {
    if (emotionHistory.length === 0) return 0
    const sum = emotionHistory.reduce((acc, e) => acc + e.confidence, 0)
    return Math.round(sum / emotionHistory.length)
  }

  const getEmotionIcon = (emotion: string) => {
    switch (emotion) {
      case "happy":
        return <Smile className="w-6 h-6 text-green-500" />
      case "sad":
        return <Frown className="w-6 h-6 text-red-500" />
      default:
        return <Meh className="w-6 h-6 text-yellow-500" />
    }
  }

  const averageConfidence = getAverageConfidence()

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Confidence Meter</h3>

      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full rounded-lg mb-3 bg-black"
        style={{ display: isRecording ? "block" : "none" }}
      />
      <canvas ref={canvasRef} className="hidden" />

      <div className="space-y-3">
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-medium text-gray-600">Overall Confidence</span>
            <span className="text-sm font-bold text-indigo-600">{averageConfidence}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${averageConfidence}%` }}
            />
          </div>
        </div>

        {currentEmotion && (
          <div className="flex items-center gap-2 p-2 bg-white rounded-lg">
            {getEmotionIcon(currentEmotion.emotion)}
            <div className="flex-1">
              <p className="text-xs font-medium text-gray-700 capitalize">{currentEmotion.emotion}</p>
              <p className="text-xs text-gray-500">{Math.round(currentEmotion.confidence)}% detected</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ConfidenceMeter
