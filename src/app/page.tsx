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

  useEffect(() => {
    const content = contentRef.current

    if (!content) {
      return
    }

    const controller = new AbortController()
    const { signal } = controller

    const reveal = () => {
      if (signal.aborted) {
        return
      }

      window.clearTimeout(timeout)
      controller.abort()
      setReady(true)
    }

    const timeout = window.setTimeout(reveal, 2500)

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

      if (!signal.aborted && image.naturalWidth > 0 && typeof image.decode === "function") {
        await image.decode()
      }
    }

    const images = Array.from(content.querySelectorAll("img"))
    const pending = images.map(prepareImage)

    // El navegador calcula las fuentes usadas antes de comprobarlas.
    content.querySelector(".hero-section")?.getBoundingClientRect()

    void Promise.allSettled([
      ...pending,
      document.fonts.ready,
    ]).then(reveal)

    return () => {
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [])

  return (
    <main className="overflow-x-hidden bg-background text-foreground">
      <EntryGate />

      <div
        ref={contentRef}
        data-home-content={ready ? "ready" : "loading"}
        style={{
          display: "contents",
          visibility: ready ? "visible" : "hidden",
        }}
      >
        <style>{`
          [data-home-content="loading"] #catalogo .animate-fade-in-up {
            animation: none;
          }

          [data-home-content="ready"] #catalogo .animate-fade-in-up {
            animation-delay: 0s !important;
          }
        `}</style>

        <HeroSection />
        <CatalogSection />
        <FeaturedSection />
        <Footer />
      </div>
    </main>
  )
}