// Shared pricing catalog. The homepage pricing cards and the checkout API
// both read from here, so the amount a visitor clicks is the amount Stripe
// charges — the client never sends a price.

export type PlanId = "starter" | "growth" | "premium"
export type BillingCycle = "monthly" | "yearly"

export type PricingPlan = {
  id: PlanId
  name: string
  /** Price in USD for one month. */
  monthlyUsd: number
  /** Short line shown above the feature list. */
  tagline: string
  features: string[]
  highlighted?: boolean
}

export const YEARLY_DISCOUNT = 0.2

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    monthlyUsd: 0,
    tagline: "Start building your insights hub:",
    features: [
      "Daily AI match brief (top 5)",
      "Verified salary bands",
      "Company insight dashboards",
      "1-click apply, unlimited",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    monthlyUsd: 17,
    tagline: "Start building your insights hub:",
    features: [
      "Daily AI match brief (top 5)",
      "Verified salary bands",
      "Company insight dashboards",
      "1-click apply, unlimited",
    ],
    highlighted: true,
  },
  {
    id: "premium",
    name: "Premium",
    monthlyUsd: 99,
    tagline: "Start building your insights hub:",
    features: [
      "Everything in Pro",
      "Multi-profile career portfolios",
      "Shared talent rooms",
      "Recruiter view (read-only)",
    ],
  },
]

export const getPlanById = (id?: string | null) =>
  PRICING_PLANS.find((plan) => plan.id === id) ?? null

export const normalizeBillingCycle = (billing?: string | null): BillingCycle =>
  billing === "yearly" ? "yearly" : "monthly"

/** Monthly rate shown on the pricing cards (yearly billing saves 20%). */
export const getMonthlyRate = (
  plan: PricingPlan,
  billing: BillingCycle
): number =>
  billing === "yearly"
    ? plan.monthlyUsd * (1 - YEARLY_DISCOUNT)
    : plan.monthlyUsd

/** Total amount charged per billing cycle, in USD. */
export const getPlanAmountUsd = (
  plan: PricingPlan,
  billing: BillingCycle
): number => {
  if (billing === "yearly") {
    return roundMoney(plan.monthlyUsd * 12 * (1 - YEARLY_DISCOUNT))
  }

  return roundMoney(plan.monthlyUsd)
}

const roundMoney = (value: number) => Math.round(value * 100) / 100
