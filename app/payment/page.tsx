import PayForm from "./_components/PayForm"

export default async function PaymentPage({
  searchParams,
}: {
  searchParams: Promise<{
    canceled?: string
    plan?: string
    billing?: string
  }>
}) {
  const { canceled, plan, billing } = await searchParams

  if (canceled) {
    console.log("order canceled")
  }

  return <PayForm canceled={canceled} plan={plan} billing={billing} />
}
