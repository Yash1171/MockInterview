"use client"

import React from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { speakText } from "../utils/textToSpeech"

interface FeedbackModalProps {
  isOpen: boolean
  onClose: () => void
  feedback: string
  questionNumber: number
  totalQuestions: number
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, onClose, feedback, questionNumber, totalQuestions }) => {
  React.useEffect(() => {
    if (isOpen && feedback) {
      speakText(feedback)
    }
  }, [isOpen, feedback])

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl">Feedback</DialogTitle>
          <DialogDescription>
            Question {questionNumber} of {totalQuestions}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-green-100 to-emerald-100 p-4 rounded-lg border-l-4 border-green-500">
            <p className="text-gray-800 text-lg leading-relaxed">{feedback}</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={onClose} className="flex-1 bg-blue-500 hover:bg-blue-600">
              {questionNumber === totalQuestions ? "Finish Interview" : "Next Question"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default FeedbackModal
