"use client"

import { useEffect, useRef, useState } from "react"
import { CatalogSection } from "@/components/catalog-section"
import { FeaturedSection } from "@/components/featured-section"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { EntryGate } from "@/components/legal/entry-gate"

export default function HomePage() {
  const contentRef = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const content = contentRef.current

    if (!content) {
      return
    }

    const controller = new AbortController()
    const { signal } = controller

    let frame: number | null = null

    const pageLoaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") {
        resolve()
        return
      }

      const finish = () => resolve()

      window.addEventListener("load", finish, { once: true, signal })
      signal.addEventListener("abort", finish, { once: true })
    })

    const prepareImage = async (image: HTMLImageElement) => {
      if (image.loading === "lazy") {
        image.loading = "eager"
      }

      if (!image.complete) {
        await new Promise<void>((resolve) => {
          const finish = () => resolve()

          image.addEventListener("load", finish, { once: true, signal })
          image.addEventListener("error", finish, { once: true, signal })
          signal.addEventListener("abort", finish, { once: true })
        })
      }

      if (signal.aborted) {
        return
      }

      if (image.naturalWidth === 0) {
        throw new Error("No se pudo cargar una imagen.")
      }

      if (typeof image.decode === "function") {
        await image.decode()
      }
    }

    const images = Array.from(content.querySelectorAll("img"))
    const pending = images.map(prepareImage)

    // El navegador calcula las fuentes usadas antes de comprobarlas.
    content.querySelector(".hero-section")?.getBoundingClientRect()

    void Promise.all([
      pageLoaded,
      ...pending,
      document.fonts.ready,
    ]).then(
      () => {
        if (signal.aborted) {
          return
        }

        frame = window.requestAnimationFrame(() => {
          frame = window.requestAnimationFrame(() => {
            if (!signal.aborted) {
              setReady(true)
            }
          })
        })
      },
      () => {
        if (!signal.aborted) {
          setFailed(true)
          controller.abort()
        }
      }
    )

    return () => {
      controller.abort()

      if (frame !== null) {
        window.cancelAnimationFrame(frame)
      }
    }
  }, [])

  return (
    <main className="overflow-x-hidden bg-background text-foreground">
      <EntryGate />

      {failed && (
        <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
          <p role="alert">No se pudo completar la carga.</p>
          <button
            type="button"
            className="cursor-pointer text-gold underline underline-offset-4"
            onClick={() => window.location.reload()}
          >
            Volver a intentar
          </button>
        </div>
      )}

      <div
        ref={contentRef}
        data-home-content={ready ? "ready" : "loading"}
        style={{
          display: "contents",
          visibility: ready ? "visible" : "hidden",
        }}
      >
        <HeroSection />
        <CatalogSection />
        <FeaturedSection />
        <Footer />
      </div>
    </main>
  )
}