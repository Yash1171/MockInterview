"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { questionsByRole, introductionQuestion, generateResumeQuestions } from "../data/questions"
import type { TechStack, Question } from "../data/questions"
import type { ResumeData } from "../utils/resumeParser"
import QuestionDisplay from "./QuestionDisplay"
import VideoRecorder from "./VideoRecorder"
import RecordingsModal from "./RecordingsModal"
import FeedbackModal from "./FeedbackModal"
import ReportModal from "./ReportModal"
import ConfidenceMeter from "./ConfidenceMeter"
import { Button } from "@/components/ui/button"
import { speakText, stopSpeaking } from "../utils/textToSpeech"
import { Home } from "lucide-react"

interface MockInterviewProps {
  techStack: TechStack
  resumeData?: ResumeData
  onHome: () => void
}

const MockInterview: React.FC<MockInterviewProps> = ({ techStack, resumeData, onHome }) => {
  const roleQuestions = questionsByRole[techStack]
  const resumeQuestions = resumeData ? generateResumeQuestions(resumeData) : []
  const allQuestions: Question[] = [introductionQuestion, ...resumeQuestions, ...roleQuestions]

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [recordings, setRecordings] = useState<Blob[]>([])
  const [isRecordingsModalOpen, setIsRecordingsModalOpen] = useState(false)
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false)
  const [isReportModalOpen, setIsReportModalOpen] = useState(false)
  const [isQuestionAsked, setIsQuestionAsked] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [currentFeedback, setCurrentFeedback] = useState("")
  const [isFeedbackLoading, setIsFeedbackLoading] = useState(false)
  const [userResponses, setUserResponses] = useState<string[]>([])

  useEffect(() => {
    const timer = setTimeout(() => {
      askQuestion()
    }, 500)
    return () => clearTimeout(timer)
  }, [currentQuestionIndex])

  const askQuestion = () => {
    setIsQuestionAsked(true)
    setIsSpeaking(true)
    const currentQuestion = allQuestions[currentQuestionIndex]
    speakText(currentQuestion.question, () => {
      setIsSpeaking(false)
    })
  }

  const handleNextQuestion = () => {
    stopSpeaking()
    if (currentQuestionIndex < allQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setIsQuestionAsked(false)
    }
  }

  const handlePreviousQuestion = () => {
    stopSpeaking()
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
      setIsQuestionAsked(false)
    }
  }

  const handleRecordingComplete = (blob: Blob) => {
    setRecordings([...recordings, blob])
    const feedback = allQuestions[currentQuestionIndex].feedback
    setCurrentFeedback(feedback)
    setIsFeedbackModalOpen(true)
  }

  const handleFeedbackClose = () => {
    setIsFeedbackModalOpen(false)
  }

  const currentQuestion = allQuestions[currentQuestionIndex]
  const isInterviewComplete = recordings.length === allQuestions.length

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            {techStack.charAt(0).toUpperCase() + techStack.slice(1)} Interview
          </h1>
          {resumeData && <p className="text-sm text-gray-600 mt-1">Candidate: {resumeData.name}</p>}
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm text-gray-600">Progress</p>
            <p className="text-2xl font-bold text-purple-600">
              {recordings.length}/{allQuestions.length}
            </p>
          </div>
          <Button onClick={onHome} variant="outline" size="icon" className="rounded-full bg-transparent">
            <Home className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <QuestionDisplay question={currentQuestion.question} isSpeaking={isSpeaking} />
          <div className="mt-4 flex justify-between">
            <Button onClick={handlePreviousQuestion} disabled={currentQuestionIndex === 0}>
              Previous Question
            </Button>
            <Button onClick={handleNextQuestion} disabled={currentQuestionIndex === allQuestions.length - 1}>
              Next Question
            </Button>
          </div>
        </div>
        <div>
          <VideoRecorder onRecordingComplete={handleRecordingComplete} onRecordingStateChange={setIsRecording} />
          <div className="mt-4">
            <ConfidenceMeter isRecording={isRecording} />
          </div>
        </div>
      </div>

      <div className="flex gap-4 justify-center flex-wrap">
        <Button onClick={() => setIsRecordingsModalOpen(true)} className="text-lg px-8 py-3">
          View Recordings ({recordings.length})
        </Button>
        {isInterviewComplete && (
          <Button
            onClick={() => setIsReportModalOpen(true)}
            className="text-lg px-8 py-3 bg-green-600 hover:bg-green-700"
          >
            View Report
          </Button>
        )}
      </div>

      <RecordingsModal
        isOpen={isRecordingsModalOpen}
        onClose={() => setIsRecordingsModalOpen(false)}
        recordings={recordings}
      />
      <FeedbackModal
        isOpen={isFeedbackModalOpen}
        onClose={handleFeedbackClose}
        feedback={currentFeedback}
        questionNumber={currentQuestionIndex + 1}
        totalQuestions={allQuestions.length}
      />
      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        techStack={techStack}
        totalQuestions={allQuestions.length}
        recordingsCount={recordings.length}
        recordings={recordings} // pass recordings for performance analysis
      />
    </div>
  )
}

export default MockInterview
