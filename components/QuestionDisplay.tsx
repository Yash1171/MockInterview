"use client"

import type React from "react"

interface QuestionDisplayProps {
  question: string
  isSpeaking?: boolean
}

const QuestionDisplay: React.FC<QuestionDisplayProps> = ({ question, isSpeaking = false }) => {
  return (
    <div className="bg-gradient-to-r from-blue-400 to-indigo-500 p-6 rounded-lg shadow-md text-white">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Interview Question:</h2>
        {isSpeaking && (
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
          </div>
        )}
      </div>
      <p className="text-xl">{question}</p>
    </div>
  )
}

export default QuestionDisplay
