"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import Testimonials from "./Testimonials"
import { ChevronDown } from "lucide-react"

interface StartModalProps {
  onStart: () => void
}

const StartModal: React.FC<StartModalProps> = ({ onStart }) => {
  const [showTestimonials, setShowTestimonials] = useState(false)

  return (
    <div className="w-full max-w-6xl">
      <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 text-center mb-8">
        <h1 className="text-5xl font-bold mb-4 text-gray-800">Mock Interview Platform</h1>
        <p className="text-xl text-gray-600 mb-8">
          Practice your interview skills with AI-powered questions, real-time feedback, and confidence tracking
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6">
            <div className="text-3xl font-bold text-blue-600 mb-2">10K+</div>
            <p className="text-gray-700">Successful Interviews</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6">
            <div className="text-3xl font-bold text-purple-600 mb-2">95%</div>
            <p className="text-gray-700">Success Rate</p>
          </div>
          <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg p-6">
            <div className="text-3xl font-bold text-pink-600 mb-2">24/7</div>
            <p className="text-gray-700">Available Practice</p>
          </div>
        </div>

        <Button
          onClick={onStart}
          className="text-lg px-12 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
        >
          Start Your Interview
        </Button>

        <button
          onClick={() => setShowTestimonials(!showTestimonials)}
          className="mt-8 flex items-center justify-center gap-2 text-purple-600 hover:text-purple-700 font-semibold mx-auto"
        >
          {showTestimonials ? "Hide" : "See"} Success Stories
          <ChevronDown className={`w-5 h-5 transition-transform ${showTestimonials ? "rotate-180" : ""}`} />
        </button>
      </div>

      {showTestimonials && (
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          <Testimonials />
        </div>
      )}
    </div>
  )
}

export default StartModal
