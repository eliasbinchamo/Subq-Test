export type UserRole = 'job_seeker' | 'employer' | 'admin'

export type JobType = 'full_time' | 'part_time' | 'contract' | 'internship' | 'temporary'

export type WorkMode = 'onsite' | 'hybrid' | 'remote'

export type ExperienceLevel = 'internship' | 'entry' | 'mid' | 'senior' | 'lead' | 'executive'

export type JobStatus = 'draft' | 'published' | 'paused' | 'closed'

export type ApplicationStatus =
  | 'applied'
  | 'screening'
  | 'interview'
  | 'offer'
  | 'hired'
  | 'rejected'
  | 'withdrawn'

export type InterviewStatus = 'scheduled' | 'completed' | 'cancelled' | 'no_show'

export interface User {
  id: string
  email: string
  fullName: string
  role: UserRole
  avatarUrl?: string
  headline?: string
  location?: string
  createdAt: string
}

export interface Company {
  id: string
  ownerId: string
  name: string
  slug: string
  logoUrl?: string
  website: string
  description: string
  industry: string
  companySize: string
  foundedYear: number
  location: string
  createdAt: string
}

export interface Job {
  id: string
  companyId: string
  postedBy: string
  title: string
  slug: string
  description: string
  requirements: string[]
  responsibilities: string[]
  location: string
  workMode: WorkMode
  jobType: JobType
  experienceLevel: ExperienceLevel
  category: string
  salaryMin: number
  salaryMax: number
  salaryCurrency: string
  status: JobStatus
  featured: boolean
  expiresAt: string
  createdAt: string
  updatedAt: string
}

export interface Skill {
  id: string
  name: string
}

export interface JobSkill {
  jobId: string
  skillId: string
}

export interface Application {
  id: string
  jobId: string
  applicantId: string
  coverLetter: string
  resumeUrl: string
  status: ApplicationStatus
  createdAt: string
  updatedAt: string
}

export interface SavedJob {
  id: string
  userId: string
  jobId: string
  createdAt: string
}

export interface Interview {
  id: string
  applicationId: string
  scheduledAt: string
  location: string
  notes: string
  status: InterviewStatus
}

export interface Notification {
  id: string
  userId: string
  type: string
  title: string
  body: string
  read: boolean
  createdAt: string
}
