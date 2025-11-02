"use client"

import { useState } from "react"
import MockInterview from "../components/MockInterview"
import StartModal from "../components/StartModal"
import TechStackSelector from "../components/TechStackSelector"
import ResumeUpload from "../components/ResumeUpload"
import type { TechStack } from "../data/questions"
import type { ResumeData } from "../utils/resumeParser"

export default function Home() {
  const [stage, setStage] = useState<"start" | "resume" | "techstack" | "interview">("start")
  const [selectedTechStack, setSelectedTechStack] = useState<TechStack>("frontend")
  const [resumeData, setResumeData] = useState<ResumeData | undefined>()

  const handleStart = () => {
    setStage("resume")
  }

  const handleResumeUpload = (data: ResumeData) => {
    setResumeData(data)
    setStage("techstack")
  }

  const handleResumeSkip = () => {
    setResumeData(undefined)
    setStage("techstack")
  }

  const handleTechStackSelect = (stack: TechStack) => {
    setSelectedTechStack(stack)
    setStage("interview")
  }

  const handleHome = () => {
    setStage("techstack")
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 flex items-center justify-center p-4">
      {stage === "start" && <StartModal onStart={handleStart} />}
      {stage === "resume" && <ResumeUpload onResumeUpload={handleResumeUpload} onSkip={handleResumeSkip} />}
      {stage === "techstack" && <TechStackSelector onSelect={handleTechStackSelect} />}
      {stage === "interview" && (
        <div className="w-full max-w-7xl bg-white rounded-lg shadow-xl p-8">
          <MockInterview techStack={selectedTechStack} resumeData={resumeData} onHome={handleHome} />
        </div>
      )}
    </main>
  )
}
