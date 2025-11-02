export interface ResumeData {
  name: string
  email: string
  phone: string
  skills: string[]
  experience: string[]
  education: string[]
  projects: string[]
}

export async function parseResume(file: File): Promise<ResumeData> {
  const text = await file.text()

  // Extract skills (look for common skill keywords)
  const skillKeywords = [
    "JavaScript",
    "TypeScript",
    "React",
    "Vue",
    "Angular",
    "Node.js",
    "Python",
    "Java",
    "C++",
    "SQL",
    "MongoDB",
    "PostgreSQL",
    "AWS",
    "Docker",
    "Kubernetes",
    "Git",
    "REST API",
    "GraphQL",
    "HTML",
    "CSS",
    "Tailwind",
    "Bootstrap",
    "Express",
    "Django",
    "Spring",
    "Microservices",
    "CI/CD",
    "Linux",
    "DevOps",
    "Agile",
    "Scrum",
  ]

  const skills = skillKeywords.filter((skill) => text.toLowerCase().includes(skill.toLowerCase()))

  // Extract email
  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)
  const email = emailMatch ? emailMatch[0] : ""

  // Extract phone
  const phoneMatch = text.match(/(\+?1?\s?)?(\$?\d{3}\$?[\s.-]?)?\d{3}[\s.-]?\d{4}/)
  const phone = phoneMatch ? phoneMatch[0] : ""

  // Extract name (usually first line or near email)
  const lines = text.split("\n").filter((line) => line.trim())
  const name = lines[0] || "Candidate"

  // Extract experience, education, and projects (simple extraction)
  const experience = text.match(/(?:experience|worked|developed|led)[^.]*\./gi) || []
  const education = text.match(/(?:degree|bachelor|master|diploma|university|college)[^.]*\./gi) || []
  const projects = text.match(/(?:project|built|created|developed)[^.]*\./gi) || []

  return {
    name: name.substring(0, 50),
    email,
    phone,
    skills: skills.slice(0, 10),
    experience: experience.slice(0, 3).map((e) => e.substring(0, 100)),
    education: education.slice(0, 2).map((e) => e.substring(0, 100)),
    projects: projects.slice(0, 3).map((p) => p.substring(0, 100)),
  }
}
