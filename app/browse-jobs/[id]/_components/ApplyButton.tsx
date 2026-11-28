"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowUpRight } from "lucide-react"
import { toast } from "sonner"

import { useSession } from "@/lib/auth-client"
import {
  createApplication,
  getApplicationsCount,
} from "@/lib/actions/applications"
import { getUserPremiumById } from "@/lib/api/users-client"
import type { JobFormData } from "@/lib/types/job"

const FREE_APPLICATION_LIMIT = 10

const ApplyButton = ({ job }: { job: JobFormData }) => {
  const router = useRouter()
  const { data: session, isPending } = useSession()
  const [loading, setLoading] = useState(false)

  const user = session?.user

  const handleApply = async () => {
    if (!user) {
      toast.error("Please sign in to apply")
      router.push(`/sign-in?redirectTo=/browse-jobs/${job._id}`)
      return
    }

    if (user.role !== "seeker") {
      toast.warning("Only job seekers can apply")
      return
    }

    try {
      setLoading(true)

      // is premium user
      const premiumResult = await getUserPremiumById(user.id)
      console.log(premiumResult)

      const countResult = await getApplicationsCount(
        `applicantId=${encodeURIComponent(user.id)}`
      )

      if (!premiumResult.premium && countResult.count >= FREE_APPLICATION_LIMIT) {
        toast.warning("You've reached your free application limit")
        router.push("/payment")
        return
      }

      const res = await createApplication({
        jobId: job._id ?? "",
        jobRef: job.ref || "",
        jobTitle: job.jobTitle,
        companyName: job.companyName,
        location: job.location || "",
        jobType: job.jobType || "",
        workplaceType: job.workplaceType || "",
        applicantId: user.id,
        applicantName: user.name || "",
        applicantEmail: user.email || "",
      })

      if (res?.alreadyApplied) {
        toast.info("You already applied to this job")
      } else {
        toast.success("Application submitted successfully!")
        router.push("/browse-jobs")
      }
    } catch (error) {
      console.error("Application error:", error)
      toast.error("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleApply}
      disabled={isPending || loading}
      className="rounded-lg bg-[#5c53fe] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#4940e8] disabled:cursor-not-allowed disabled:opacity-50"
    >
      {loading ? "Applying..." : "Apply Now"}
      <ArrowUpRight size={15} className="ml-1 inline" />
    </button>
  )
}

export default ApplyButton
