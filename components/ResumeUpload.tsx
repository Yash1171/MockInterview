"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Upload } from "lucide-react"
import type { ResumeData } from "../utils/resumeParser"
import { parseResume } from "../utils/resumeParser"

interface ResumeUploadProps {
  onResumeUpload: (resumeData: ResumeData) => void
  onSkip: () => void
}

const ResumeUpload: React.FC<ResumeUploadProps> = ({ onResumeUpload, onSkip }) => {
  const [isLoading, setIsLoading] = useState(false)
  const [fileName, setFileName] = useState<string>("")

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsLoading(true)
    setFileName(file.name)

    try {
      const resumeData = await parseResume(file)
      onResumeUpload(resumeData)
    } catch (error) {
      console.error("Error parsing resume:", error)
      alert("Error parsing resume. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Upload Your Resume</h2>

      <div className="border-2 border-dashed border-purple-300 rounded-lg p-8 text-center mb-6 hover:border-purple-500 transition">
        <Upload className="w-12 h-12 text-purple-500 mx-auto mb-4" />
        <label className="cursor-pointer">
          <span className="text-purple-600 font-semibold hover:text-purple-700">Click to upload</span>
          <input
            type="file"
            accept=".txt,.pdf,.doc,.docx"
            onChange={handleFileChange}
            disabled={isLoading}
            className="hidden"
          />
        </label>
        <p className="text-gray-500 text-sm mt-2">or drag and drop</p>
        <p className="text-gray-400 text-xs mt-1">TXT, PDF, DOC, DOCX</p>
      </div>

      {fileName && <p className="text-sm text-green-600 mb-4 text-center">File selected: {fileName}</p>}

      <div className="flex gap-4">
        <Button onClick={onSkip} variant="outline" className="flex-1 bg-transparent" disabled={isLoading}>
          Skip
        </Button>
        <Button disabled={!fileName || isLoading} className="flex-1 bg-purple-600 hover:bg-purple-700">
          {isLoading ? "Processing..." : "Continue"}
        </Button>
      </div>
    </div>
  )
}

export default ResumeUpload
