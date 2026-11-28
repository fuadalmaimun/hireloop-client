"use client"

import { useState } from "react"
import Link from "next/link"
import { BarChart3, Crown, Plus, Zap } from "lucide-react"

import {
  PRICING_PLANS,
  YEARLY_DISCOUNT,
  getMonthlyRate,
  getPlanAmountUsd,
  type BillingCycle,
  type PlanId,
} from "@/lib/constants/pricing"

const planIcons: Record<PlanId, typeof Crown> = {
  starter: Crown,
  growth: BarChart3,
  premium: Zap,
}

const formatPrice = (value: number) =>
  Number.isInteger(value) ? value.toFixed(0) : value.toFixed(2)

const formatTotal = (value: number) =>
  value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

// Homepage pricing — sits between the featured jobs and the footer CTA.
// Paid plans link to /payment with the plan + billing cycle, and the checkout
// API charges the catalog amount for that exact combination.

export default function Pricing() {
  const [billing, setBilling] = useState<BillingCycle>("monthly")

  return (
    <section
      id="pricing"
      className="scroll-mt-20 bg-[#010109] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Badge */}
        <div className="flex items-center justify-center gap-2 font-mono text-[10px] tracking-[0.25em] text-[#827aff] uppercase sm:text-xs">
          <span
            className="size-1.5 rounded-[2px] bg-[#6e5fff]"
            aria-hidden="true"
          />
          Pricing
          <span
            className="size-1.5 rounded-[2px] bg-[#6e5fff]"
            aria-hidden="true"
          />
        </div>

        {/* Heading */}
        <h2 className="mx-auto mt-4 max-w-xl text-center font-manrope text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-[44px]">
          Pay for the leverage,
          <br className="hidden sm:block" /> not the listings
        </h2>

        {/* Billing toggle */}
        <div className="mt-8 flex justify-center sm:mt-10">
          <div
            role="group"
            aria-label="Billing cycle"
            className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#141418] p-1"
          >
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              aria-pressed={billing === "monthly"}
              className={
                "flex h-8 items-center rounded-full px-4 text-xs font-medium transition-colors " +
                (billing === "monthly"
                  ? "bg-white text-[#010109]"
                  : "text-white/65 hover:text-white")
              }
            >
              Monthly
            </button>

            <button
              type="button"
              onClick={() => setBilling("yearly")}
              aria-pressed={billing === "yearly"}
              className={
                "flex h-8 items-center gap-1.5 rounded-full pr-1 pl-4 text-xs font-medium transition-colors " +
                (billing === "yearly"
                  ? "bg-white text-[#010109]"
                  : "text-white/65 hover:text-white")
              }
            >
              Yearly
              <span className="rounded-full bg-[#6e5fff] px-2 py-0.5 text-[9px] font-semibold whitespace-nowrap text-white">
                Save {Math.round(YEARLY_DISCOUNT * 100)}%
              </span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="mt-10 grid grid-cols-1 gap-4 text-left sm:mt-12 md:grid-cols-3">
          {PRICING_PLANS.map((plan) => {
            const Icon = planIcons[plan.id]
            const monthlyRate = getMonthlyRate(plan, billing)
            const yearlyTotal = getPlanAmountUsd(plan, "yearly")
            const isFree = plan.monthlyUsd === 0

            return (
              <article
                key={plan.id}
                className={
                  "flex h-full flex-col rounded-2xl border p-5 transition-colors sm:p-6 " +
                  (plan.highlighted
                    ? "border-white/15 bg-[#1b1b1f]"
                    : "border-white/[0.07] bg-[#101013] hover:border-white/15")
                }
              >
                {/* Plan + rate */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <Icon
                      className="size-4 shrink-0 text-white/85"
                      aria-hidden="true"
                    />
                    <h3 className="truncate font-manrope text-base font-semibold text-white">
                      {plan.name}
                    </h3>
                  </div>

                  <p className="flex shrink-0 items-baseline gap-0.5">
                    <span className="font-manrope text-3xl font-bold tracking-tight text-white">
                      ${formatPrice(monthlyRate)}
                    </span>
                    <span className="text-[10px] text-white/40">/month</span>
                  </p>
                </div>

                {billing === "yearly" && !isFree ? (
                  <p className="mt-1 text-right text-[10px] text-white/35">
                    Billed ${formatTotal(yearlyTotal)} yearly
                  </p>
                ) : null}

                {/* Features */}
                <div className="mt-4 border-t border-white/10 pt-4">
                  <p className="text-xs text-white/60">{plan.tagline}</p>

                  <ul className="mt-3 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs text-white/80"
                      >
                        <Plus
                          className="mt-0.5 size-3 shrink-0 text-white/40"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="mt-auto pt-6">
                  <Link
                    href={
                      isFree
                        ? "/sign-up"
                        : `/payment?plan=${plan.id}&billing=${billing}`
                    }
                    className={
                      "flex h-10 w-full items-center justify-between rounded-lg px-4 text-xs font-medium transition-colors " +
                      (plan.highlighted
                        ? "bg-white text-[#010109] hover:bg-white/85"
                        : "border border-white/10 bg-[#141418] text-white hover:bg-white/10")
                    }
                  >
                    Choose This Plan
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
