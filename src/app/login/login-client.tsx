"use client"

import { Inter } from "next/font/google"
import { useState } from "react"

import { GoogleSignInButton } from "@/components/auth/google-sign-in-button"
import { LoginForm } from "./login-form"

const descriptionFont =
  Inter({
    subsets: ["latin"],
    weight: "400",
    display: "swap",
  })

type Mode =
  | "login"
  | "register"
  | "forgot"

type Props = {
  nextPath: string
  errorReturnPath: string
  oauthErrorMessage?: string
}

export function LoginClient({
  nextPath,
  errorReturnPath,
  oauthErrorMessage = "",
}: Props) {
  const [mode, setMode] =
    useState<Mode>("login")

  return (
    <main
      className="
        flex
        h-dvh
        min-h-dvh
        max-h-dvh
        overflow-y-auto
        bg-background
        px-4
        py-[clamp(1.5rem,6vh,5rem)]
        font-serif
        text-foreground
        sm:px-6
        max-sm:[@media(max-height:700px)]:py-2
      "
    >
      <div
        className="
          featured-card
          mx-auto
          my-auto
          w-full
          max-w-md
          rounded-[34px]
          bg-black
          p-[clamp(1.5rem,4vh,2.5rem)]
          text-center
          [&_.telegram-button:active]:scale-[0.98]
          [&_.telegram-button]:font-serif
          [&_.telegram-button]:font-medium
          [&_.telegram-button]:text-[17px]
          max-sm:[&_.telegram-button]:text-[16px]
          max-sm:[@media(max-height:700px)]:p-4
        "
      >
        <span
          className="
            mb-[clamp(0.75rem,2vh,1.25rem)]
            block
            text-[16px]
            font-semibold
            uppercase
            tracking-[0.34em]
            text-gold
            max-sm:text-[14px]
            max-sm:tracking-[0.24em]
            max-sm:[@media(max-height:700px)]:mb-2
          "
        >
          The Golden Circle
        </span>

        <h1
          className="
            mb-[clamp(0.625rem,1.6vh,1rem)]
            text-[clamp(2.5rem,6vh,3rem)]
            font-normal
            leading-tight
            max-sm:[@media(max-height:700px)]:mb-1
          "
        >
          Acceso privado
        </h1>

        <p
          className={`
            ${descriptionFont.className}
            mb-[clamp(1.25rem,3.5vh,2rem)]
            text-[16px]
            leading-relaxed
            text-foreground/60
            max-sm:text-[15px]
            max-sm:[@media(max-height:700px)]:mb-3
          `}
        >
          Inicia sesión para continuar.
        </p>

        <GoogleSignInButton
          nextPath={nextPath}
          label="Iniciar sesión con Google"
          errorReturnPath={
            errorReturnPath
          }
        />

        {oauthErrorMessage && (
          <p
            className={`
              ${descriptionFont.className}
              mt-4
              text-sm
              leading-relaxed
              text-red-300
            `}
            role="alert"
          >
            {oauthErrorMessage}
          </p>
        )}

        <div
          className="
            my-[clamp(1rem,3vh,1.5rem)]
            flex
            items-center
            gap-3
            max-sm:[@media(max-height:700px)]:my-2
          "
          aria-hidden="true"
        >
          <span className="h-px flex-1 bg-gold/15" />

          <span
            className="
              text-[12px]
              font-medium
              uppercase
              tracking-[0.3em]
              text-gold/60
            "
          >
            o
          </span>

          <span className="h-px flex-1 bg-gold/15" />
        </div>

        <div
          className={`
            ${descriptionFont.className}
            [&>div>button:nth-of-type(2)]:hidden
            [&_input]:text-[16px]
            [&_input]:font-normal
            [&_input]:tracking-normal
            [&_input]:placeholder:text-[16px]
            [&_input]:placeholder:font-normal
            [&_input]:placeholder:tracking-normal
          `}
        >
          <LoginForm
            mode={mode}
            setMode={setMode}
            onlyLogin
            nextPath={nextPath}
          />
        </div>
      </div>
    </main>
  )
}