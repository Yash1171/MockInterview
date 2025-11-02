"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"

interface RecordingsModalProps {
  isOpen: boolean
  onClose: () => void
  recordings: Blob[]
}

const RecordingsModal: React.FC<RecordingsModalProps> = ({ isOpen, onClose, recordings }) => {
  const downloadRecording = (recording: Blob, index: number) => {
    const url = URL.createObjectURL(recording)
    const element = document.createElement("a")
    element.setAttribute("href", url)
    element.setAttribute("download", `interview-response-${index + 1}-${new Date().getTime()}.webm`)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
    URL.revokeObjectURL(url)
  }

  const downloadAllRecordings = async () => {
    for (let i = 0; i < recordings.length; i++) {
      downloadRecording(recordings[i], i)
      // Add delay between downloads to avoid browser blocking
      await new Promise((resolve) => setTimeout(resolve, 500))
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold mb-2">Your Recordings</DialogTitle>
          <DialogDescription>Review your interview responses. Click on a video to play.</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[60vh] overflow-y-auto p-4">
          {recordings.map((recording, index) => (
            <div key={index} className="space-y-2">
              <video src={URL.createObjectURL(recording)} controls className="w-full h-auto border rounded-lg" />
              <Button
                onClick={() => downloadRecording(recording, index)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-sm"
              >
                Download Response {index + 1}
              </Button>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between gap-2">
          {recordings.length > 0 && (
            <Button onClick={downloadAllRecordings} className="bg-green-600 hover:bg-green-700">
              Download All
            </Button>
          )}
          <Button onClick={onClose} variant="outline">
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default RecordingsModal
