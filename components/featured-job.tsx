"use client"

import Link from "next/link"
import { useMemo } from "react"
import { BriefcaseBusiness, Clock3, MapPin } from "lucide-react"

import { useJobSearch } from "@/components/job-search-provider"
import { JOB_TYPES, WORKPLACE_TYPES } from "@/lib/constants/job-options"
import type { JobFormData, JobOption } from "@/lib/types/job"

const MAX_FEATURED_JOBS = 6

const optionLabel = (options: JobOption[], value?: string) => {
  if (!value) return ""

  const normalized = value.toLowerCase().replace(/[^a-z]/g, "")
  const match = options.find(
    (option) => option.value.toLowerCase().replace(/[^a-z]/g, "") === normalized
  )

  return match?.label ?? value
}

const formatAmount = (value?: string) => {
  if (!value) return ""

  const amount = Number(String(value).replace(/[^\d.]/g, ""))
  if (!amount) return ""

  return amount.toLocaleString("en-US")
}

const salaryLabel = (job: JobFormData) => {
  const min = formatAmount(job.salaryMin)
  const max = formatAmount(job.salaryMax)

  const range = min && max ? `${min} – ${max}` : min || max
  if (!range) return ""

  const period = (job.salaryPeriod || "").toLowerCase()
  const suffix = period.includes("year")
    ? "/year"
    : period.includes("month")
      ? "/month"
      : period
        ? `/${period}`
        : ""

  return `${range}${suffix}`
}

// Featured jobs shown below the hero. The banner search inputs drive the
// filtering here, so results update as the visitor types.

export default function FeaturedJob({ jobs }: { jobs: JobFormData[] }) {
  const { query, location } = useJobSearch()

  const featuredJobs = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    const locationTerm = location.trim().toLowerCase()

    return jobs
      .filter((job) => Boolean(job._id && job.jobTitle))
      .filter((job) => {
        if (locationTerm) {
          const jobLocation = (job.location || "").toLowerCase()

          if (!jobLocation.includes(locationTerm)) return false
        }

        if (!searchTerm) return true

        const haystack = [
          job.jobTitle,
          job.companyName,
          job.category,
          job.skills,
          job.jobDescription,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()

        return haystack.includes(searchTerm)
      })
      .slice(0, MAX_FEATURED_JOBS)
  }, [jobs, query, location])

  const isFiltering = Boolean(query.trim() || location.trim())

  return (
    <section
      id="featured-jobs"
      className="scroll-mt-20 bg-[#010109] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Badge */}
        <div className="flex items-center justify-center gap-2 font-mono text-[10px] tracking-[0.25em] text-[#827aff] uppercase sm:text-xs">
          <span
            className="size-1.5 rounded-[2px] bg-[#6e5fff]"
            aria-hidden="true"
          />
          Smart Job Discovery
          <span
            className="size-1.5 rounded-[2px] bg-[#6e5fff]"
            aria-hidden="true"
          />
        </div>

        {/* Heading */}
        <h2 className="mx-auto mt-4 max-w-2xl text-center font-manrope text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-[44px]">
          The roles you&apos;d never find by searching
        </h2>

        {/* Job cards */}
        {featuredJobs.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-4 text-left sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {featuredJobs.map((job) => (
              <FeaturedJobCard key={job._id} job={job} />
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-12 max-w-md rounded-2xl border border-dashed border-white/10 bg-[#0d0d10] px-6 py-12 text-center sm:mt-14">
            <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-white/5">
              <BriefcaseBusiness
                className="size-5 text-white/70"
                aria-hidden="true"
              />
            </span>

            <h3 className="mt-4 font-manrope text-lg font-semibold text-white">
              No roles match your search
            </h3>

            <p className="mt-1.5 text-sm text-white/50">
              {isFiltering
                ? "Try a different job title, skill or location."
                : "New opportunities will show up here as soon as they're posted."}
            </p>
          </div>
        )}

        {/* View all */}
        <div className="mt-10 flex justify-center sm:mt-12">
          <Link
            href="/browse-jobs"
            className="inline-flex h-10 items-center rounded-xl bg-white px-5 text-sm font-medium text-[#010109] transition-colors hover:bg-white/85"
          >
            View all jobs
          </Link>
        </div>
      </div>
    </section>
  )
}

function FeaturedJobCard({ job }: { job: JobFormData }) {
  const href = `/browse-jobs/${job._id}`
  const workplace = optionLabel(WORKPLACE_TYPES, job.workplaceType)
  const jobType = optionLabel(JOB_TYPES, job.jobType)
  const salary = salaryLabel(job)

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-white/[0.07] bg-[#141418] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#5c53fe]/40 hover:shadow-[0_12px_35px_rgba(92,83,254,0.08)] sm:p-6">
      <h3 className="font-manrope text-lg leading-snug font-semibold text-white">
        <Link
          href={href}
          className="transition-colors group-hover:text-[#b3a5ff]"
        >
          {job.jobTitle}
        </Link>
      </h3>

      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/45">
        {job.companyName ? `${job.companyName} — ` : ""}
        {job.jobDescription}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {job.location ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#1a1a1f] px-2.5 py-1 text-[10px] text-white/70">
            <MapPin className="size-3" aria-hidden="true" />
            {job.location}
          </span>
        ) : null}

        {workplace ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#1a1a1f] px-2.5 py-1 text-[10px] text-white/70">
            <span
              className="size-1.5 rounded-full bg-[#6e5fff]"
              aria-hidden="true"
            />
            {workplace}
          </span>
        ) : null}

        {salary ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#1a1a1f] px-2.5 py-1 text-[10px] text-white/70">
            <Clock3 className="size-3" aria-hidden="true" />
            {salary}
          </span>
        ) : null}

        {!salary && jobType ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#1a1a1f] px-2.5 py-1 text-[10px] text-white/70">
            <BriefcaseBusiness className="size-3" aria-hidden="true" />
            {jobType}
          </span>
        ) : null}
      </div>

      <div className="mt-auto pt-6">
        <Link
          href={href}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80 transition-colors hover:text-white"
        >
          Apply Now
          <span
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5"
          >
            →
          </span>
        </Link>
      </div>
    </article>
  )
}
