"use client"

import type React from "react"
import type { TechStack } from "@/data/questions"

interface TechStackSelectorProps {
  onSelect: (stack: TechStack) => void
}

const TechStackSelector: React.FC<TechStackSelectorProps> = ({ onSelect }) => {
  const stacks: { id: TechStack; label: string; description: string; icon: string }[] = [
    {
      id: "frontend",
      label: "Frontend Developer",
      description: "React, Vue, Angular, CSS, JavaScript",
      icon: "🎨",
    },
    {
      id: "backend",
      label: "Backend Developer",
      description: "Node.js, Python, Java, Databases, APIs",
      icon: "⚙️",
    },
    {
      id: "fullstack",
      label: "Full Stack Developer",
      description: "Complete web development across all layers",
      icon: "🚀",
    },
  ]

  return (
    <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl w-full">
      <h2 className="text-3xl font-bold mb-2 text-center text-gray-800">Select Your Role</h2>
      <p className="text-center text-gray-600 mb-8">Choose the role you want to practice for</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stacks.map((stack) => (
          <button
            key={stack.id}
            onClick={() => onSelect(stack.id)}
            className="p-6 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all duration-200 text-left"
          >
            <div className="text-4xl mb-3">{stack.icon}</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{stack.label}</h3>
            <p className="text-sm text-gray-600">{stack.description}</p>
          </button>
        ))}
      </div>
    </div>
  )
}

export default TechStackSelector
