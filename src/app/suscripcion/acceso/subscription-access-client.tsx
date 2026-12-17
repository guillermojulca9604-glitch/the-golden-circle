"use client"

import Link from "next/link"
import { Inter } from "next/font/google"

import { GoogleSignInButton } from "@/components/auth/google-sign-in-button"

const descriptionFont =
  Inter({
    subsets: ["latin"],
    weight: "400",
    display: "swap",
  })

type Plan =
  | "monthly"
  | "quarterly"

type Props = {
  plan: Plan
  oauthErrorMessage?: string
}

export function SubscriptionAccessClient({
  plan,
  oauthErrorMessage = "",
}: Props) {
  const nextPath =
    `/checkout?plan=${plan}`

  const loginPath =
    "/login" +
    `?next=${encodeURIComponent(
      nextPath
    )}`

  return (
    <main className="flex min-h-dvh items-center bg-background px-6 py-20 font-serif text-foreground max-sm:px-4 max-sm:py-4">
      <div className="featured-card mx-auto w-full max-w-md rounded-[34px] bg-black p-8 text-center md:p-10 max-sm:p-5 max-sm:[&_.telegram-button]:gap-2! max-sm:[&_.telegram-button]:px-3! [&_.telegram-button]:text-[17px] [&_.telegram-button]:font-medium max-sm:[&_.telegram-button]:text-[16px]! max-sm:[&_.telegram-button]:whitespace-nowrap!">
        <span className="mb-5 block text-[16px] font-semibold uppercase tracking-[0.34em] text-gold max-sm:text-[14px] max-sm:tracking-[0.24em] max-sm:mb-3">
          The Golden Circle
        </span>

        <h1 className="mb-4 text-5xl font-normal leading-tight max-sm:mb-2 max-sm:whitespace-nowrap max-sm:text-[clamp(1.85rem,8vw,2.25rem)]">
          Crear cuenta
        </h1>

        <p className={`${descriptionFont.className} mb-8 text-[16px] leading-relaxed text-muted-foreground max-sm:mb-5 max-sm:text-[15px]`}>
          Regístrate para continuar.
        </p>

        <GoogleSignInButton
          nextPath={nextPath}
          label="Registrarse con Google"
          errorReturnPath={
            `/suscripcion/acceso?plan=${plan}`
          }
        />

        {oauthErrorMessage && (
          <p
            className={`${descriptionFont.className} mt-4 text-sm leading-relaxed text-red-300`}
            role="alert"
          >
            {oauthErrorMessage}
          </p>
        )}

        <Link
          href={loginPath}
          className={`${descriptionFont.className} mt-7 block text-[15px] text-gold/70 transition hover:text-gold max-sm:mt-5 max-sm:text-[14px]`}
        >
          ¿Ya tienes una cuenta? Inicia sesión
        </Link>
      </div>
    </main>
  )
}