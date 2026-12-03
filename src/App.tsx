import { Route, Routes } from 'react-router-dom'
import { Toaster } from '@/components/ui'
import { SiteLayout } from '@/components/layout/SiteLayout'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { HomePage } from '@/pages/Home'
import { JobsPage } from '@/pages/Jobs'
import { JobDetailPage } from '@/pages/JobDetail'
import { CompaniesPage } from '@/pages/Companies'
import { CompanyDetailPage } from '@/pages/CompanyDetail'
import { LoginPage } from '@/pages/Login'
import { RegisterPage } from '@/pages/Register'
import { NotFoundPage } from '@/pages/NotFound'
import { SeekerOverview } from '@/pages/seeker/Overview'
import { SeekerApplications } from '@/pages/seeker/Applications'
import { SeekerSavedJobs } from '@/pages/seeker/SavedJobs'
import { SeekerProfile } from '@/pages/seeker/Profile'
import { EmployerOverview } from '@/pages/employer/Overview'
import { EmployerJobs } from '@/pages/employer/Jobs'
import { EmployerJobForm } from '@/pages/employer/JobForm'
import { EmployerCandidates } from '@/pages/employer/Candidates'
import { EmployerCompany } from '@/pages/employer/Company'

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="jobs" element={<JobsPage />} />
          <Route path="jobs/:slug" element={<JobDetailPage />} />
          <Route path="companies" element={<CompaniesPage />} />
          <Route path="companies/:slug" element={<CompanyDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />

        <Route path="seeker" element={<DashboardLayout role="seeker" />}>
          <Route index element={<SeekerOverview />} />
          <Route path="applications" element={<SeekerApplications />} />
          <Route path="saved" element={<SeekerSavedJobs />} />
          <Route path="profile" element={<SeekerProfile />} />
        </Route>

        <Route path="employer" element={<DashboardLayout role="employer" />}>
          <Route index element={<EmployerOverview />} />
          <Route path="jobs" element={<EmployerJobs />} />
          <Route path="jobs/new" element={<EmployerJobForm />} />
          <Route path="candidates" element={<EmployerCandidates />} />
          <Route path="company" element={<EmployerCompany />} />
        </Route>
      </Routes>
      <Toaster />
    </>
  )
}
