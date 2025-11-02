"use client"

import { Star } from "lucide-react"

interface Testimonial {
  name: string
  role: string
  company: string
  text: string
  rating: number
  initials: string
  color: string
}

const testimonials: Testimonial[] = [
  {
    name: "Sarah Johnson",
    role: "Frontend Developer",
    company: "Tech Innovations Inc.",
    text: "This mock interview platform helped me prepare for my dream job. The realistic questions and instant feedback were invaluable. I got the job!",
    rating: 5,
    initials: "SJ",
    color: "bg-gradient-to-br from-blue-400 to-blue-600",
  },
  {
    name: "Michael Chen",
    role: "Backend Engineer",
    company: "Cloud Systems Ltd.",
    text: "The confidence meter and emotion detection feature really helped me understand my nervousness patterns. I'm much more confident now.",
    rating: 5,
    initials: "MC",
    color: "bg-gradient-to-br from-purple-400 to-purple-600",
  },
  {
    name: "Emily Rodriguez",
    role: "Full Stack Developer",
    company: "Digital Solutions Co.",
    text: "Resume-based questions were spot on! The AI understood my background and asked relevant questions. Highly recommended!",
    rating: 5,
    initials: "ER",
    color: "bg-gradient-to-br from-pink-400 to-pink-600",
  },
  {
    name: "David Kumar",
    role: "Software Engineer",
    company: "StartUp Ventures",
    text: "The video recording and playback feature helped me see my mistakes and improve. Best interview prep tool I've used.",
    rating: 5,
    initials: "DK",
    color: "bg-gradient-to-br from-green-400 to-green-600",
  },
]

export default function Testimonials() {
  return (
    <section className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">What Our Users Say</h2>
          <p className="text-gray-600">Join thousands of successful candidates who landed their dream jobs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 border border-gray-200"
            >
              <div className="flex items-center mb-4">
                <div
                  className={`w-12 h-12 rounded-full ${testimonial.color} flex items-center justify-center text-white font-bold text-lg mr-4`}
                >
                  {testimonial.initials}
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-gray-800 text-sm">{testimonial.name}</h3>
                  <p className="text-xs text-gray-600">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-gray-700 text-sm mb-4 leading-relaxed">{testimonial.text}</p>
              <p className="text-xs text-purple-600 font-semibold">{testimonial.company}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
