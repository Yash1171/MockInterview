export type TechStack = "frontend" | "backend" | "fullstack"

export interface Question {
  question: string
  feedback: string
  category?: string
  type?: "introduction" | "resume" | "role-specific"
}

export const introductionQuestion: Question = {
  question:
    "Please introduce yourself. Tell us about your background, experience, and what interests you about this role.",
  feedback:
    "Great introduction! Remember to highlight your key achievements and how your experience aligns with the role.",
  category: "Introduction",
  type: "introduction",
}

export function generateResumeQuestions(resumeData: any): Question[] {
  const questions: Question[] = []

  if (resumeData.skills && resumeData.skills.length > 0) {
    const topSkills = resumeData.skills.slice(0, 3).join(", ")
    questions.push({
      question: `I see you have experience with ${topSkills}. Can you tell me about a project where you used these technologies?`,
      feedback: "Excellent! Providing specific project examples really strengthens your answer.",
      category: "Skills",
      type: "resume",
    })
  }

  if (resumeData.experience && resumeData.experience.length > 0) {
    questions.push({
      question: "Can you walk us through one of your most challenging projects and how you overcame the obstacles?",
      feedback: "Great storytelling! Highlighting problem-solving skills is very valuable.",
      category: "Experience",
      type: "resume",
    })
  }

  if (resumeData.projects && resumeData.projects.length > 0) {
    questions.push({
      question: "Tell us about a project you're most proud of. What was your role and what did you learn?",
      feedback: "Perfect! Showing pride in your work and continuous learning is impressive.",
      category: "Projects",
      type: "resume",
    })
  }

  // Add default resume questions if not enough
  while (questions.length < 3) {
    questions.push({
      question: "What are your career goals and how do you plan to achieve them?",
      feedback: "Good! Having clear goals shows ambition and direction.",
      category: "Career",
      type: "resume",
    })
  }

  return questions.slice(0, 3)
}

export const questionsByRole: Record<TechStack, Question[]> = {
  frontend: [
    {
      question: "Tell me about your experience with React or Vue.js.",
      feedback: "Great! Try to mention specific projects and the challenges you overcame.",
      category: "Framework Knowledge",
    },
    {
      question: "How do you optimize performance in frontend applications?",
      feedback: "Excellent! Remember to mention lazy loading, code splitting, and memoization.",
      category: "Performance",
    },
    {
      question: "Explain the difference between CSS Grid and Flexbox.",
      feedback: "Good explanation! Both are important for modern responsive design.",
      category: "CSS",
    },
    {
      question: "How do you handle state management in large applications?",
      feedback: "Nice! Mention tools like Redux, Context API, or Zustand.",
      category: "State Management",
    },
    {
      question: "What is your experience with responsive design and mobile-first approach?",
      feedback: "Perfect! Mobile-first is crucial in modern web development.",
      category: "Responsive Design",
    },
    {
      question: "How do you ensure accessibility in your web applications?",
      feedback: "Excellent! WCAG compliance and semantic HTML are important.",
      category: "Accessibility",
    },
    {
      question: "Describe your experience with version control systems like Git.",
      feedback: "Great! Git is essential for collaboration in development teams.",
      category: "Tools",
    },
    {
      question: "What testing frameworks have you used for frontend development?",
      feedback: "Perfect! Jest, React Testing Library, and Cypress are popular choices.",
      category: "Testing",
    },
  ],
  backend: [
    {
      question: "Tell me about your experience with backend frameworks like Node.js, Python, or Java.",
      feedback: "Great! Mention specific projects and the frameworks you've used.",
      category: "Framework Knowledge",
    },
    {
      question: "How do you design and structure a RESTful API?",
      feedback: "Excellent! Remember to follow REST principles and best practices.",
      category: "API Design",
    },
    {
      question: "Explain your experience with databases - SQL vs NoSQL.",
      feedback: "Good! Discuss when to use each type and your experience with both.",
      category: "Databases",
    },
    {
      question: "How do you handle authentication and authorization in your applications?",
      feedback: "Perfect! JWT, OAuth, and session management are key concepts.",
      category: "Security",
    },
    {
      question: "What is your experience with microservices architecture?",
      feedback: "Excellent! Discuss scalability, deployment, and communication patterns.",
      category: "Architecture",
    },
    {
      question: "How do you optimize database queries and improve performance?",
      feedback: "Great! Indexing, query optimization, and caching are important.",
      category: "Performance",
    },
    {
      question: "Describe your experience with deployment and DevOps practices.",
      feedback: "Perfect! Docker, CI/CD pipelines, and cloud platforms are valuable.",
      category: "DevOps",
    },
    {
      question: "How do you handle error handling and logging in production systems?",
      feedback: "Excellent! Proper logging and monitoring are crucial for reliability.",
      category: "Reliability",
    },
  ],
  fullstack: [
    {
      question: "Tell me about your full-stack development experience.",
      feedback: "Great! Mention both frontend and backend technologies you've used.",
      category: "Overview",
    },
    {
      question: "How do you approach building a complete web application from scratch?",
      feedback: "Excellent! Discuss planning, architecture, and implementation strategy.",
      category: "Architecture",
    },
    {
      question: "Explain your experience with frontend frameworks and backend technologies.",
      feedback: "Good! Mention specific stacks like MERN, LAMP, or Django + React.",
      category: "Tech Stack",
    },
    {
      question: "How do you ensure smooth communication between frontend and backend?",
      feedback: "Perfect! API design, documentation, and testing are key.",
      category: "Integration",
    },
    {
      question: "What is your experience with databases and data modeling?",
      feedback: "Excellent! Discuss schema design and optimization strategies.",
      category: "Databases",
    },
    {
      question: "How do you handle deployment and scaling of full-stack applications?",
      feedback: "Great! Mention containerization, cloud platforms, and load balancing.",
      category: "Deployment",
    },
    {
      question: "Describe your experience with version control and team collaboration.",
      feedback: "Perfect! Git workflows and code review practices are important.",
      category: "Collaboration",
    },
    {
      question: "How do you approach testing in a full-stack application?",
      feedback: "Excellent! Unit, integration, and end-to-end testing are all important.",
      category: "Testing",
    },
  ],
}

export const questions = questionsByRole.frontend
