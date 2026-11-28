import { NextResponse } from "next/server"
import { headers } from "next/headers"
import type Stripe from "stripe"

import { stripe } from "@/lib/stripe"
import { getSession } from "@/lib/core/server"
import {
  getPlanAmountUsd,
  getPlanById,
  normalizeBillingCycle,
} from "@/lib/constants/pricing"

export async function POST(request: Request) {
  try {
    const userSession = await getSession()
    const headersList = await headers()
    const origin = headersList.get("origin")

    if (!userSession?.user) {
      return NextResponse.json({ error: "Please login first" }, { status: 401 })
    }

    const body = (await request.json().catch(() => ({}))) as {
      plan?: string
      billing?: string
    }

    const plan = getPlanById(body.plan)
    const billingCycle = normalizeBillingCycle(body.billing)

    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = []

    if (plan) {
      // Price comes from the server-side catalog, never from the client, so a
      // visitor is charged exactly the rate shown on the pricing card.
      const amountUsd = getPlanAmountUsd(plan, billingCycle)

      if (amountUsd <= 0) {
        return NextResponse.json(
          { error: "The Starter plan is free — create an account instead." },
          { status: 400 }
        )
      }

      lineItems.push({
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: Math.round(amountUsd * 100),
          product_data: { name: `${plan.name} Plan` },
          recurring: {
            interval: billingCycle === "yearly" ? "year" : "month",
          },
        },
      })
    } else {
      // Legacy role-based plans (no plan selected, e.g. apply flow).
      const priceId =
        userSession.user.role === "recruiter"
          ? "price_1Uba3H3r7syD08pc3WgK2bIf"
          : "price_1Ub0oO3r7syD08pcNW5jsieV"

      lineItems.push({ price: priceId, quantity: 1 })
    }

    // Create Checkout Sessions from body params.
    const session = await stripe.checkout.sessions.create({
      line_items: lineItems,
      mode: "subscription",

      customer_email: userSession?.user.email,
      metadata: {
        userId: userSession.user.id,
        role: userSession.user.role ?? "",
        plan: plan?.id ?? "default",
        billing: billingCycle,
      },
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      // Provide a name (for example, hosted_web_0001) to label this Checkout integration and measure its conversion independently
      integration_identifier: "hire_loop_web-001",
    })
    return NextResponse.json({
      url: session.url,
    })
  } catch (err) {
    const error: Error & { statusCode?: number } =
      err instanceof Error ? err : new Error(String(err))
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
