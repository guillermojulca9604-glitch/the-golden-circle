import "server-only"

import { supabaseAdmin } from "@/lib/supabase/admin"

export async function readVipNotice() {
  const { data, error } = await supabaseAdmin
    .from("vip_plan_notice")
    .select("visible, message")
    .eq("id", 1)
    .maybeSingle()

  if (error || !data) {
    return null
  }

  return {
    visible: data.visible === true,
    message: String(data.message ?? "").trim(),
  }
}

export async function VipNotice() {
  const notice =
    await readVipNotice()

  if (!notice?.visible || !notice.message) {
    return null
  }

  return (
    <div className="tgc-vip-notice">
      <span aria-hidden="true">
        ✦
      </span>

      <span className="min-w-0">
        {notice.message
          .split(/([\p{N}\p{P}\p{S}]+)/u)
          .map((part, index) =>
            /^[\p{N}\p{P}\p{S}]+$/u.test(part) ? (
              <span
                key={index}
                style={{
                  fontFamily:
                    "Arial, Helvetica, sans-serif",
                  fontSize: "inherit",
                  fontWeight: 400,
                  lineHeight: "inherit",
                  letterSpacing: "inherit",
                  color: "inherit",
                }}
              >
                {part}
              </span>
            ) : (
              part
            )
          )}
      </span>

      <span aria-hidden="true">
        ✦
      </span>
    </div>
  )
}