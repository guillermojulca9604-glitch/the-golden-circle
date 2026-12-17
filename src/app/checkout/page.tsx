import Link from "next/link"
import { Inter, Source_Serif_4 } from "next/font/google"
import { redirect } from "next/navigation"

import { AuthTopbarSimple } from "@/components/auth-topbar-simple"
import { SessionGuard } from "@/components/session-guard"
import { getVipPricingSettings } from "@/lib/mercadopago/plan-prices"
import { supabaseAdmin } from "@/lib/supabase/admin"
import { createClient } from "@/lib/supabase/server"
import { ActivateAccessButton } from "./activate-access-button"

const descriptionFont =
  Inter({
    subsets: ["latin"],
    weight: "400",
    display: "swap",
  })

const priceFont =
  Source_Serif_4({
    subsets: ["latin"],
    weight: "300",
    display: "swap",
  })

type Plan =
  | "monthly"
  | "quarterly"

type Props = {
  searchParams: Promise<{
    plan?: string
  }>
}

const plans: Record<
  Plan,
  {
    label: string
    description: string
  }
> = {
  monthly: {
    label: "Mensual",
    description:
      "Descubre una nueva experiencia.",
  },

  quarterly: {
    label: "Trimestral",
    description:
      "Descubre una nueva experiencia.",
  },
}

export const dynamic =
  "force-dynamic"

export default async function CheckoutPage({
  searchParams,
}: Props) {
  const params =
    await searchParams

  const plan: Plan =
    params.plan === "quarterly"
      ? "quarterly"
      : "monthly"

  const supabase =
    await createClient()

  const {
    data: { user },
  } =
    await supabase.auth.getUser()

  if (!user) {
    redirect("/")
  }

  const {
    data: membership,
  } =
    await supabaseAdmin
      .from("memberships")
      .select("id")
      .eq(
        "user_id",
        user.id
      )
      .eq(
        "status",
        "active"
      )
      .gt(
        "expires_at",
        new Date().toISOString()
      )
      .order(
        "expires_at",
        {
          ascending: false,
        }
      )
      .limit(1)
      .maybeSingle()

  if (membership) {
    redirect("/vip")
  }

  /*
   * Obtener el precio vigente desde Supabase.
   * Si la promoción está activa, se usa
   * el precio promocional.
   * Si está pausada, se usa el normal.
   */
  const vipPricing =
    await getVipPricingSettings()

  const selectedPlan = {
    ...plans[plan],
    price: `S/ ${vipPricing.effective[plan]}`,
  }

  const [
    currency,
    amount,
  ] =
    selectedPlan.price.split(" ")

  return (
    <main className="min-h-dvh overflow-x-hidden bg-background px-4 pt-11 text-foreground sm:px-6 [&>header_:is(a,button)]:font-semibold sm:[&>header_:is(a,button)]:text-[14px] max-sm:[&>header_:is(a,button)]:text-[11px]">
      <SessionGuard mode="checkout" />
      <AuthTopbarSimple compactOnMobile />

      <section className="mx-auto flex min-h-[calc(100dvh-2.75rem)] max-w-5xl items-center py-[clamp(1.5rem,4vh,3rem)] max-sm:items-start max-sm:py-4">
        <div className="w-full">
          <div className="mb-[clamp(1.5rem,4vh,2rem)] text-center max-sm:mb-4">
            <span className="pricing-label mb-3 block max-sm:mb-2 text-[17px]! font-semibold tracking-[0.28em]! md:text-[18px]! md:tracking-[0.34em]!">
              Checkout
            </span>

            <h1 className="checkout-premium-title text-[clamp(2.25rem,5vw,3.75rem)] font-light leading-none max-sm:text-[clamp(1.65rem,7vw,2.15rem)] max-sm:leading-tight">
              CONFIRMAR COMPRA
            </h1>

            <p className={`${descriptionFont.className} mx-auto mt-4 max-w-xl text-[16px] leading-6 text-muted-foreground max-sm:mt-3 max-sm:text-[15px]`}>
              Revisa tu membresía antes de
              continuar.
            </p>
          </div>

          <div className="checkout-premium-card rounded-[34px] bg-black p-[clamp(1.5rem,3vw,2rem)] max-sm:p-4">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px] max-sm:gap-4">
              <div className="space-y-5 max-sm:space-y-4">
                <div>
                  <p className="checkout-premium-label text-[16px] font-semibold max-sm:text-[12px] uppercase tracking-[0.3em]! max-sm:tracking-[0.16em]!">
                    Membresía
                  </p>

                  <h2 className="mt-3 text-3xl font-medium max-sm:mt-2 max-sm:text-2xl">
                    {selectedPlan.label}
                  </h2>

                  <p className={`${descriptionFont.className} mt-3 text-[16px] text-foreground/60 max-sm:mt-2 max-sm:text-[15px]`}>
                    {selectedPlan.description}
                  </p>
                </div>

                <div className="rounded-2xl border border-gold/15 bg-black/40 p-[clamp(1.25rem,3vw,1.5rem)] max-sm:p-4">
                  <p className="checkout-premium-label text-[16px] font-semibold max-sm:text-[12px] uppercase tracking-[0.3em]! max-sm:tracking-[0.16em]!">
                    Acceso a
                  </p>

                  <p className="mt-3 text-2xl font-medium text-gold max-sm:mt-2 max-sm:text-xl">
                    Comunidad VIP
                  </p>

                  <p className={`${descriptionFont.className} mt-3 text-[16px] leading-6 text-foreground/60 max-sm:mt-2 max-sm:text-[15px]`}>
                    Contenido privado y futuras
                    actualizaciones durante toda
                    tu membresía.
                  </p>
                </div>

                <Link
                  href="/pricing"
                  className={`${descriptionFont.className} inline-block cursor-pointer text-[16px] text-gold/80 transition hover:text-gold max-sm:text-[15px]`}
                >
                  Cambiar membresía
                </Link>
              </div>

              {/*
               * VIÑETA TOTAL
               *
               * Contenido centrado verticalmente.
               * Espacio equilibrado arriba y abajo.
               * Se conservan los estilos y funciones.
               */}
              <aside className="flex min-h-[320px] flex-col justify-center rounded-2xl border border-gold/15 bg-black/40 p-[clamp(1.25rem,3vw,1.5rem)] max-sm:min-h-0 max-sm:p-4">
                <div className="w-full [&>.telegram-button]:text-[13px] [&>.telegram-button]:font-semibold [&>.telegram-button]:leading-4">
                  <p className="mb-3 text-[16px] font-semibold max-sm:text-[12px] uppercase tracking-[0.3em] text-gold/70">
                    Total
                  </p>

                  <div
                    className={`${priceFont.className} mb-6 flex items-baseline gap-1.5 text-gold/90 max-sm:mb-4`}
                    style={{
                      fontVariantNumeric:
                        "lining-nums tabular-nums",
                    }}
                  >
                    <span className="text-xl font-light leading-none">
                      {currency}
                    </span>

                    <span className="text-5xl font-light leading-none tracking-[-0.015em]">
                      {amount}
                    </span>
                  </div>

                  <ActivateAccessButton
                    plan={plan}
                  />

                  <p className={`${descriptionFont.className} mt-5 text-[16px] leading-6 text-foreground/55 max-sm:mt-4 max-sm:text-[15px]`}>
                    Serás redirigido a Mercado
                    Pago para completar la
                    operación.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}