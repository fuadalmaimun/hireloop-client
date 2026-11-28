import FeaturedJob from "@/components/featured-job"
import Footer from "@/components/footer"
import { Hero } from "@/components/hero"
import { JobSearchProvider } from "@/components/job-search-provider"
import Pricing from "@/components/pricing"
import { getJobs } from "@/lib/api/jobs"
import type { JobFormData } from "@/lib/types/job"

export default async function Page() {
  let jobs: JobFormData[] = []

  try {
    jobs = await getJobs()
  } catch (error) {
    console.error("Failed to load featured jobs:", error)
  }

  return (
    <div className="min-h-screen bg-[#010109]">
      <JobSearchProvider>
        <Hero />
        <FeaturedJob jobs={jobs} />
      </JobSearchProvider>
      <Pricing />
      <Footer />
    </div>
  )
}
