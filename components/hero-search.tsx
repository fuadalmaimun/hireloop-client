"use client"

import type { FormEvent } from "react"
import { MapPin, Search } from "lucide-react"

import { useJobSearch } from "@/components/job-search-provider"

export const trendingPositions = [
  "Frontend Developer",
  "Product Designer",
  "DevOps Engineer",
]

// Banner search — typing filters the featured jobs section below. Submitting
// just scrolls the visitor down to the results.

export function HeroSearch() {
  const { query, location, setQuery, setLocation } = useJobSearch()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    document
      .getElementById("featured-jobs")
      ?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-6 flex max-w-[550px] flex-col items-stretch gap-1 overflow-hidden rounded-xl border border-white/20 bg-[#101010] p-1.5 shadow-2xl sm:mt-8 sm:flex-row sm:items-center sm:gap-0 sm:rounded-2xl sm:p-1"
      >
        {/* Job Search Input */}
        <label className="flex min-h-10 flex-1 items-center gap-2.5 px-3 sm:min-h-11">
          <Search className="size-4 shrink-0 text-white/80" />
          <span className="sr-only">Job title, skill or company</span>
          <input
            type="text"
            name="query"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Job title, skill or company"
            className="w-full bg-transparent text-xs text-white outline-none placeholder:text-white/55 sm:text-sm"
          />
        </label>

        {/* Vertical Divider for Desktop */}
        <div className="hidden h-6 w-px bg-white/20 sm:block" />

        {/* Location Input */}
        <label className="flex min-h-10 flex-1 items-center gap-2.5 border-t border-white/10 px-3 sm:min-h-11 sm:border-t-0">
          <MapPin className="size-4 shrink-0 text-white/80" />
          <span className="sr-only">Location or Remote</span>
          <input
            type="text"
            name="location"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="Location or Remote"
            className="w-full bg-transparent text-xs text-white outline-none placeholder:text-white/55 sm:text-sm"
          />
        </label>

        {/* Submit Button */}
        <button
          type="submit"
          aria-label="Search jobs"
          className="flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#5c53fe] px-4 text-xs font-medium text-white transition-colors hover:bg-[#6c63ff] sm:h-10 sm:w-10 sm:px-0 sm:text-sm"
        >
          <Search className="size-4 text-white" />
          <span className="font-medium sm:hidden">Search Jobs</span>
        </button>
      </form>

      {/* Trending Positions */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 px-2 sm:mt-5">
        <span className="mr-1 text-[10px] text-white/55 sm:text-xs">
          Trending Position
        </span>

        {trendingPositions.map((position) => (
          <button
            key={position}
            type="button"
            onClick={() => setQuery(position)}
            aria-pressed={query === position}
            className={
              "flex h-6 cursor-pointer items-center rounded-full border px-2.5 text-[9px] transition-colors sm:h-7 sm:px-3 sm:text-[10px] " +
              (query === position
                ? "border-[#5c53fe] bg-[#5c53fe]/15 text-white"
                : "border-white/15 bg-[#1a1a1b] text-white/80 hover:border-[#5c53fe]/70")
            }
          >
            {position}
          </button>
        ))}
      </div>
    </>
  )
}
