import Image from "next/image"
import Link from "next/link"
import { Inter, Source_Serif_4 } from "next/font/google"

import styles from "./featured-section.module.css"

const numberFont =
  Source_Serif_4({
    subsets: ["latin"],
    weight: "300",
    display: "swap",
  })

const descriptionFont =
  Inter({
    subsets: ["latin"],
    weight: "400",
    display: "swap",
  })

const featuredContent = {
  badge: "Nuevo",
  title: "Anuncio Importante",
  description:
    "Contenido exclusivo disponible para los miembros de The Golden Circle. Accede a las últimas actualizaciones y material premium.",
  image:
    "/photo_2026-05-17_13-03-48.jpg",

  /*
   * Cambia únicamente este número
   * para graduar el blur de la imagen.
   */
  imageBlur: 9,
}

export function FeaturedSection() {
  return (
    <section className="relative overflow-hidden px-6 pt-8 pb-20 md:pt-12 md:pb-32 max-md:px-4 max-md:pt-6 max-md:pb-14">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center max-md:mb-8">
          <span
            className="mb-4 block text-[17px] font-semibold uppercase leading-4 tracking-[0.28em] text-[#E8C989] md:text-[18px] md:tracking-[0.34em] max-md:mb-3 supports-[background-clip:text]:bg-linear-to-b supports-[background-clip:text]:from-[#FFF0C9] supports-[background-clip:text]:via-[#E8C989] supports-[background-clip:text]:to-[#C59C56] supports-[background-clip:text]:bg-clip-text supports-[background-clip:text]:text-transparent forced-colors:bg-none forced-colors:text-[CanvasText]!"
            style={{
              filter:
                "drop-shadow(0 1px 2px rgba(0,0,0,0.85)) drop-shadow(0 0 7px rgba(212,175,95,0.22)) drop-shadow(0 0 16px rgba(212,175,95,0.10))",
            }}
          >
            Destacado
          </span>

          <h2 className="mb-6 text-3xl font-light tracking-wide text-foreground md:text-4xl lg:text-5xl max-md:mb-4 max-md:text-[1.65rem]">
            Lo Último
          </h2>

          <div className="gold-line" />
        </div>

        <div
          className="featured-card relative isolate overflow-hidden rounded-3xl hover:[--featured-halo:0.16] focus-within:[--featured-halo:0.16]"
          style={{
            background:
              "linear-gradient(145deg, #191610 0%, #0E0D0B 55%, #070706 100%) padding-box, linear-gradient(135deg, #D5B878 0%, #8F7340 18%, #49391F 38%, #342B1E 52%, #70552D 72%, #B89755 88%, #594626 100%) border-box",
            border:
              "1px solid transparent",
            boxShadow:
              "0 4px 12px rgba(0,0,0,0.48), 0 22px 48px rgba(0,0,0,0.58), 0 0 32px rgba(218,178,100,var(--featured-halo,0.095)), 0 0 62px rgba(218,178,100,0.035), inset 0 1px 0 rgba(255,235,190,0.09), inset 0 -1px 0 rgba(255,228,172,0.045)",
            transition:
              "box-shadow 500ms ease-out",
          }}
        >
          <div className="grid overflow-hidden md:grid-cols-2">
            <div className="relative min-h-105 overflow-hidden max-md:min-h-[clamp(220px,62vw,280px)]">
              <Image
                src={featuredContent.image}
                alt={featuredContent.title}
                fill
                quality={100}
                priority
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                style={{
                  filter:
                    `blur(${featuredContent.imageBlur}px)`,
                }}
              />

              <div className="absolute inset-0 bg-linear-to-r from-transparent via-transparent to-background/85" />

              <div className="absolute left-6 top-6 max-md:left-4 max-md:top-4">
                <div
                  className="flex items-center gap-2 rounded-full px-4 py-2 backdrop-blur-md max-md:px-3 max-md:py-1.5"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(34,27,16,0.78), rgba(8,7,5,0.66))",
                    border:
                      "1px solid rgba(222,188,119,0.38)",
                    boxShadow:
                      "0 4px 14px rgba(0,0,0,0.32), inset 0 1px 0 rgba(255,236,197,0.10), 0 0 16px rgba(218,178,100,0.06)",
                  }}
                >
                  <span
                    className="text-[#E8C989]"
                    style={{
                      textShadow:
                        "0 0 8px rgba(222,183,105,0.45)",
                    }}
                  >
                    ✦
                  </span>

                  <span
                    className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E8C989]"
                    style={{
                      textShadow:
                        "0 1px 2px rgba(0,0,0,0.75), 0 0 8px rgba(218,178,100,0.16)",
                    }}
                  >
                    {featuredContent.badge}
                  </span>
                </div>
              </div>
            </div>

            <div
              className="relative flex flex-col justify-center p-8 md:p-12 max-md:p-5"
              style={{
                background:
                  "#100F0C",
              }}
            >
              <div
                className={`${numberFont.className} mb-4 flex items-baseline text-[#D9B978] max-md:mb-3`}
                style={{
                  textShadow:
                    "0 1px 2px rgba(0,0,0,0.85), 0 0 9px rgba(218,178,100,0.18)",
                }}
              >
                <span className="text-[15px] font-light uppercase leading-none tracking-[0.16em] max-md:text-[14px]">
                  Novedades
                </span>

                <span className="mx-2.5 text-[0.72rem] font-light leading-none text-[#D9B978]/55">
                  ·
                </span>

                <span
                  className="text-[15px] font-light leading-none tracking-[0.06em] max-md:text-[14px]"
                  style={{
                    fontVariantNumeric:
                      "lining-nums tabular-nums",
                  }}
                >
                  2026
                </span>
              </div>

              <h3
                className="mb-6 text-2xl font-medium tracking-wide text-[#EFE9DE] md:text-4xl max-md:mb-4 max-md:text-[1.4rem]"
                style={{
                  textShadow:
                    "0 2px 4px rgba(0,0,0,0.75), 0 0 14px rgba(255,232,185,0.075)",
                }}
              >
                {featuredContent.title}
              </h3>

              <p
                className={`${descriptionFont.className} mb-8 text-[16px] leading-[26px] text-[#B5B1A9] max-md:mb-5 max-md:text-[15px] max-md:leading-[24px]`}
                style={{
                  textShadow:
                    "0 1px 2px rgba(0,0,0,0.45)",
                }}
              >
                {featuredContent.description}
              </p>

              <div className="flex w-fit flex-col items-start">
                <span className={styles.subscriptionOrbit}>
                  <span
                    className={styles.subscriptionBorderFlow}
                    aria-hidden="true"
                  >
                    <span
                      className={`${styles.subscriptionLight} ${styles.subscriptionLightFirst}`}
                    />

                    <span
                      className={`${styles.subscriptionLight} ${styles.subscriptionLightSecond}`}
                    />
                  </span>

                  <Link
                    href="/suscripcion"
                    className={`${styles.subscriptionLink} telegram-button subscription-premium-button inline-flex cursor-pointer items-center gap-3 rounded-2xl px-8 py-5 text-sm uppercase tracking-[0.28em] max-md:gap-2 max-md:px-5 max-md:py-3.5 max-md:text-xs max-md:tracking-[0.18em]`}
                  >
                    Suscripción

                    <span className="telegram-arrow text-lg max-md:text-base">
                      →
                    </span>
                  </Link>
                </span>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 rounded-[23px]"
            style={{
              boxShadow:
                "inset 0 1px 0 rgba(255,235,190,0.18), inset 1px 0 0 rgba(255,235,190,0.045), inset 0 -1px 0 rgba(255,228,172,0.035)",
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[8%] top-0 z-10 h-px bg-linear-to-r from-transparent via-[#F1D399]/35 to-transparent"
          />
        </div>
      </div>
    </section>
  )
}