"use client"

import {
  Analytics,
  type BeforeSend,
} from "@vercel/analytics/next"

const filterVisit: BeforeSend = (event) => {
  try {
    const url = new URL(
      event.url,
      window.location.origin
    )

    // Excluir el panel de administración
    if (
      event.type !== "pageview" ||
      /^\/admin(?:\/|$)/.test(url.pathname)
    ) {
      return null
    }

    // Excluir parámetros de pago y acceso
    return {
      ...event,
      url: url.origin + url.pathname,
    }
  } catch {
    return null
  }
}

export default function VisitAnalytics() {
  return (
    <Analytics beforeSend={filterVisit} />
  )
}