import { revalidatePath } from "next/cache"

import { readVipNotice } from "@/components/vip-notice"
import { requireAdmin } from "@/lib/auth/require-admin"
import { getVipPricingSettings } from "@/lib/mercadopago/plan-prices"
import { supabaseAdmin } from "@/lib/supabase/admin"

import { VipPricesControls } from "./vip-prices-controls"
import { VipNoticeControls } from "./vip-notice-controls"

export const dynamic = "force-dynamic"

/*
 * Administración exclusiva del aviso.
 *
 * El texto y la visibilidad se actualizan
 * de forma independiente.
 */
async function updateNoticeAction(
  value: string | boolean
) {
  "use server"

  await requireAdmin()

  if (
    typeof value !== "boolean" &&
    (
      typeof value !== "string" ||
      !value.trim()
    )
  ) {
    throw new Error(
      "Aviso inválido."
    )
  }

  const change =
    typeof value === "boolean"
      ? {
          visible: value,
        }
      : {
          message: value.trim(),
        }

  const { data, error } =
    await supabaseAdmin
      .from("vip_plan_notice")
      .update(change)
      .eq("id", 1)
      .select("message, visible")
      .single()

  if (error || !data) {
    throw new Error(
      "No se pudo actualizar el aviso."
    )
  }

  revalidatePath("/admin/prices")
  revalidatePath("/suscripcion")
  revalidatePath("/pricing")

  return {
    message: String(data.message),
    visible: data.visible === true,
  }
}

export default async function AdminPricesPage() {
  const vipPricing =
    await getVipPricingSettings()

  const notice =
    await readVipNotice()

  return (
    <div className="mx-auto w-full max-w-7xl">
      <h1 className="pr-14 text-3xl text-foreground sm:pr-16 sm:text-4xl">
        Precios VIP
      </h1>

      <VipPricesControls
        initialPrices={{
          monthly_regular: vipPricing.regular.monthly,
          quarterly_regular: vipPricing.regular.quarterly,
          monthly_promo: vipPricing.promotional.monthly,
          quarterly_promo: vipPricing.promotional.quarterly,
        }}
        initialPromotionEnabled={vipPricing.promoEnabled}
      />

      {notice ? (
        <VipNoticeControls
          initialNotice={notice}
          updateNoticeAction={updateNoticeAction}
        />
      ) : (
        <p
          role="alert"
          className="mt-6 text-sm text-red-400"
        >
          No se pudo consultar el aviso.
        </p>
      )}
    </div>
  )
}