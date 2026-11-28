"use client"

import { createContext, useContext, useMemo, useState } from "react"

// Shared state for the homepage banner search. The hero search inputs write
// here and the featured jobs section reads from it, so typing in the banner
// filters the jobs below instantly without a round-trip.

type JobSearchContextValue = {
  query: string
  location: string
  setQuery: (value: string) => void
  setLocation: (value: string) => void
  reset: () => void
}

const JobSearchContext = createContext<JobSearchContextValue | null>(null)

export function JobSearchProvider({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = useState("")
  const [location, setLocation] = useState("")

  const value = useMemo<JobSearchContextValue>(
    () => ({
      query,
      location,
      setQuery,
      setLocation,
      reset: () => {
        setQuery("")
        setLocation("")
      },
    }),
    [query, location]
  )

  return (
    <JobSearchContext.Provider value={value}>
      {children}
    </JobSearchContext.Provider>
  )
}

export function useJobSearch() {
  const context = useContext(JobSearchContext)

  if (!context) {
    throw new Error("useJobSearch must be used inside a JobSearchProvider")
  }

  return context
}
