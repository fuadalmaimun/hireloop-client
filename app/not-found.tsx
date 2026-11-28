
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Compass,
  Search,
  Sparkles,
} from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#010109] px-5 py-16 text-white">

      {/* Background Effects */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-[#5c53fe]/20 blur-[120px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#5c53fe]/10 blur-[100px]" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">

        {/* Logo */}
        <Link href="/" className="mb-12 flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5c53fe]">
            <BriefcaseBusiness size={21} />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Hire<span className="text-[#817aff]">Loop</span>
          </span>
        </Link>

        {/* 404 Illustration */}
        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-44 w-44 rounded-full border border-[#5c53fe]/20" />
          </div>

          <h1 className="relative bg-gradient-to-b from-white via-white to-[#5c53fe] bg-clip-text text-[130px] font-black leading-none tracking-tighter text-transparent sm:text-[180px]">
            404
          </h1>

          <div className="absolute -right-3 top-2 flex h-12 w-12 rotate-12 items-center justify-center rounded-2xl border border-white/10 bg-[#151426] shadow-xl sm:-right-8">
            <Search className="text-[#817aff]" size={22} />
          </div>

          <div className="absolute -bottom-2 -left-5 flex h-11 w-11 -rotate-12 items-center justify-center rounded-xl border border-white/10 bg-[#151426] shadow-xl">
            <Compass className="text-[#817aff]" size={22} />
          </div>
        </div>

        {/* Message */}
        <div className="mb-4 flex items-center gap-2 rounded-full border border-[#5c53fe]/30 bg-[#5c53fe]/10 px-4 py-2 text-xs font-medium text-[#a9a3ff]">
          <Sparkles size={14} />
          LOST IN YOUR CAREER JOURNEY?
        </div>

        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Oops! Page Not Found
        </h2>

        <p className="mt-4 max-w-md text-sm leading-7 text-gray-400 sm:text-base">
          Looks like this opportunity doesn't exist.
          The page you're looking for may have been moved,
          deleted, or never existed.
        </p>

        {/* Action Buttons */}
        <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#5c53fe] px-7 py-3.5 text-sm font-semibold transition-all hover:-translate-y-1 hover:bg-[#7068ff] hover:shadow-lg hover:shadow-[#5c53fe]/25"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <Link
            href="/jobs"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:border-[#5c53fe]/50 hover:bg-[#5c53fe]/10"
          >
            Explore Jobs
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-16 border-t border-white/[0.07] pt-6">
          <p className="text-xs text-gray-500">
            Need a fresh start? Your next opportunity is waiting.
          </p>
          <p className="mt-3 text-xs text-gray-600">
            © {new Date().getFullYear()} HireLoop. All rights reserved.
          </p>
        </div>

      </div>
    </main>
  );
}
