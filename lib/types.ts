export interface Resume {
  _id?: string
  userId: string
  title: string
  content: string
  originalContent?: string
  isAtsOptimized: boolean
  createdAt: Date
  updatedAt: Date
  jobId?: string // If tailored for specific job
}

export interface Job {
  _id?: string
  userId?: string // Added userId field for saved jobs
  title: string
  company: string
  location: string
  link: string
  salary?: string
  description?: string
  requirements?: string[]
  matchPercentage?: number
  createdAt: Date
}

export interface JobAlert {
  role: string
  reason: string
  jobs: Job[]
}

export interface Application {
  _id?: string
  userId: string
  jobId: string
  resumeId: string
  status: "saved" | "applied" | "interview" | "offer" | "rejected"
  appliedAt: Date
  notes?: string
  updatedAt: Date
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}
