"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { Inter } from "next/font/google"

const descriptionFont =
  Inter({
    subsets: ["latin"],
    weight: "400",
    display: "swap",
  })

interface CatalogItem {
  id: number
  type: "image" | "video"
  thumbnail?: string
  videoUrl?: string
  poster?: string
  orientation?: "vertical" | "horizontal"

  /*
   * Blur de la imagen o del poster.
   */
  imageBlur?: number

  /*
   * Blur exclusivo del video principal.
   * No modifica el espejo de relleno.
   */
  videoBlur?: number

  title: string
  description: string
}

const catalogItems: CatalogItem[] = [
  {
    id: 1,
    type: "image",
    thumbnail:
      "/Image 2026-05-10 at 1.26.49 PM.jpeg",
    imageBlur: 6,
    title: "Colección Premium",
    description:
      "Contenido disponible para miembros.",
  },
  {
    id: 2,
    type: "video",
    videoUrl: "/IMG_9791.MP4",
    poster: "/poster2.jpeg",
    orientation: "vertical",

    /*
     * Poster inicial.
     */
    imageBlur: 8,

    /*
     * Video cuando está reproduciéndose.
     */
    videoBlur: 8,

    title: "Preview Especial",
    description:
      "Un pequeño adelanto de lo nuevo.",
  },
  {
    id: 3,
    type: "image",
    thumbnail:
      "/photo_2026-10-30_19-44-56.jpg",
    imageBlur: 9,
    title: "Roces Intensos",
    description:
      "Siempre terminan en algo más.",
  },
  {
    id: 4,
    type: "image",
    thumbnail:
      "photo_2026-05-17_12-49-24.jpg",
    imageBlur: 7,
    title: "Sin Reservas",
    description:
      "Saben lo que quieren y van por ello.",
  },
  {
    id: 5,
    type: "video",
    videoUrl: "/IMG_9816.MP4",
    poster: "/poster5.jpeg",
    orientation: "vertical",

    /*
     * Poster inicial.
     */
    imageBlur: 8,

    /*
     * Video cuando está reproduciéndose.
     */
    videoBlur: 8,

    title: "Detrás de Escenas",
    description:
      "Encuentros que se salieron de control.",
  },
  {
    id: 6,
    type: "image",
    thumbnail:
      "/photo_2026-05-17_12-49-21.jpg",
    imageBlur: 10,
    title: "Una Más",
    description:
      "¿Seguro que con una te basta?",
  },
]

function PlayIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="28"
      height="28"
      fill="none"
      aria-hidden="true"
      className="block h-7 w-7 translate-x-px"
    >
      <path
        d="M8.25 5.55v12.9L18.5 12 8.25 5.55Z"
        fill="currentColor"
      />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="28"
      height="28"
      fill="none"
      aria-hidden="true"
      className="block h-7 w-7"
    >
      <rect
        x="7"
        y="5.25"
        width="3.8"
        height="13.5"
        rx="0.9"
        fill="currentColor"
      />
      <rect
        x="13.2"
        y="5.25"
        width="3.8"
        height="13.5"
        rx="0.9"
        fill="currentColor"
      />
    </svg>
  )
}

function CatalogCard({
  item,
}: {
  item: CatalogItem
}) {
  const [isPlaying, setIsPlaying] =
    useState(false)

  const [isStarting, setIsStarting] =
    useState(false)

  const [videoVisible, setVideoVisible] =
    useState(false)

  const [isVertical, setIsVertical] =
    useState(false)

  const videoRef =
    useRef<HTMLVideoElement>(null)

  const bgVideoRef =
    useRef<HTMLVideoElement>(null)

  const [mirrorVisible, setMirrorVisible] =
    useState(false)

  const wantsToPlayRef = useRef(false)
  const attemptRef = useRef(0)
  const mainReadyRef = useRef(false)
  const mirrorReadyRef = useRef(false)
  const mirrorSyncedRef = useRef(false)
  const mirrorFailedRef = useRef(false)
  const videoVisibleRef = useRef(false)
  const waitRef = useRef<number | null>(null)

  const isVideoVertical =
    item.orientation === "vertical" ||
    isVertical

  const clearWait = () => {
    if (waitRef.current !== null) {
      window.clearTimeout(waitRef.current)
      waitRef.current = null
    }
  }

  useEffect(() => {
    return () => {
      wantsToPlayRef.current = false
      attemptRef.current += 1
      clearWait()
    }
  }, [])

  const pauseBothVideos = () => {
    wantsToPlayRef.current = false
    attemptRef.current += 1
    clearWait()

    videoRef.current?.pause()
    bgVideoRef.current?.pause()

    setIsStarting(false)
    setIsPlaying(false)
  }

  const revealVideo = () => {
    const video = videoRef.current

    if (
      !video ||
      video.paused ||
      video.readyState < 2 ||
      !wantsToPlayRef.current ||
      !mainReadyRef.current ||
      videoVisibleRef.current
    ) {
      return
    }

    clearWait()
    videoVisibleRef.current = true
    setVideoVisible(true)
  }

  const checkReadiness = () => {
    if (
      !wantsToPlayRef.current ||
      !mainReadyRef.current ||
      videoVisibleRef.current
    ) {
      return
    }

    if (
      !isVideoVertical ||
      mirrorReadyRef.current ||
      mirrorFailedRef.current
    ) {
      revealVideo()
      return
    }

    /*
     * Si el espejo tarda, usamos el poster
     * desenfocado como fondo provisional.
     */
    if (waitRef.current === null) {
      const attempt = attemptRef.current

      waitRef.current = window.setTimeout(() => {
        waitRef.current = null

        if (attempt === attemptRef.current) {
          revealVideo()
        }
      }, 350)
    }
  }

  const handleMirrorError = () => {
    mirrorFailedRef.current = true
    mirrorReadyRef.current = false
    setMirrorVisible(false)
    checkReadiness()
  }

  const handlePlaying = (mirror: boolean) => {
    const video = mirror
      ? bgVideoRef.current
      : videoRef.current

    if (!wantsToPlayRef.current) {
      video?.pause()
      return
    }

    if (!video || video.paused) {
      return
    }

    const attempt = attemptRef.current
    const main = videoRef.current

    if (mirror && main && !mirrorSyncedRef.current) {
      mirrorSyncedRef.current = true

      try {
        if (Math.abs(video.currentTime - main.currentTime) > 0.15) {
          video.currentTime = main.currentTime
        }
      } catch {
        // Continuar con el fotograma disponible.
      }
    }

    const ready = () => {
      if (
        attempt !== attemptRef.current ||
        !wantsToPlayRef.current ||
        video.paused ||
        video.error ||
        video.readyState < 2
      ) {
        return
      }

      if (mirror) {
        mirrorReadyRef.current = true
        mirrorFailedRef.current = false
        setMirrorVisible(true)
      } else {
        mainReadyRef.current = true
        setIsStarting(false)
        setIsPlaying(true)
      }

      checkReadiness()
    }

    if (typeof video.requestVideoFrameCallback === "function") {
      video.requestVideoFrameCallback(ready)
    } else {
      window.requestAnimationFrame(ready)
    }
  }

  const startVideo = async () => {
    const video = videoRef.current
    const mirror = bgVideoRef.current

    if (!video) {
      return
    }

    clearWait()

    const attempt = ++attemptRef.current

    wantsToPlayRef.current = true
    mainReadyRef.current = false
    mirrorReadyRef.current = false
    mirrorSyncedRef.current = false
    mirrorFailedRef.current = !mirror

    setIsStarting(true)

    if (video.error) {
      video.load()
    }

    video.muted = true

    try {
      const playback = video.play()

      if (mirror) {
        mirror.muted = true

        try {
          if (mirror.error) {
            mirror.load()
          }

          void mirror.play().catch(() => {
            if (attempt === attemptRef.current) {
              handleMirrorError()
            }
          })
        } catch {
          handleMirrorError()
        }
      }

      await playback
    } catch {
      if (attempt === attemptRef.current) {
        handleVideoError()
      }
    }
  }

  const handleVideoToggle = () => {
    const video =
      videoRef.current

    if (!video) {
      return
    }

    /*
     * Si el video sigue iniciando,
     * el botón permite cancelarlo.
     *
     * Si el navegador lo pausó
     * inesperadamente, un nuevo clic
     * vuelve a iniciar la reproducción.
     */
    if (isStarting || !video.paused) {
      pauseBothVideos()
      return
    }

    void startVideo()
  }

  const handleLoadedMetadata = () => {
    const video =
      videoRef.current

    if (!video) {
      return
    }

    setIsVertical(
      video.videoHeight >
        video.videoWidth
    )
  }

  const handleVideoPause = () => {
    if (videoRef.current?.paused && wantsToPlayRef.current) {
      pauseBothVideos()
    }
  }

  const handleVideoError = () => {
    /*
     * Ante un error, liberamos
     * el reproductor y mostramos
     * el poster para permitir
     * un nuevo intento.
     */
    pauseBothVideos()

    setMirrorVisible(false)
    videoVisibleRef.current = false
    setVideoVisible(false)
  }

  const showPauseControl =
    isStarting || isPlaying

  return (
    <article
      className="relative isolate h-full overflow-hidden rounded-2xl transition-shadow duration-500 ease-out motion-reduce:transition-none"
      style={{
        background:
          "linear-gradient(145deg, #191610 0%, #0E0D0B 55%, #070706 100%) padding-box, linear-gradient(180deg, #90774B 0%, #806941 28%, #77613D 58%, #846C44 100%) border-box",
        border:
          "1px solid transparent",
        boxShadow:
          "0 3px 8px rgba(0,0,0,0.48), 0 16px 32px rgba(0,0,0,0.54), 0 0 26px rgba(218,178,100,0.065), inset 0 -1px 0 rgba(255,228,172,0.045)",
      }}
    >
      <div className="relative aspect-4/3 overflow-hidden rounded-t-[15px] bg-black">
        {item.type === "video" &&
          item.videoUrl && (
            <>
              {/*
               * Video real.
               * Se muestra cuando existe
               * un fotograma preparado.
               */}
              <div
                className={`absolute inset-0 z-10 overflow-hidden rounded-t-[15px] bg-black transition-opacity duration-300 ease-out ${
                  videoVisible
                    ? "opacity-100"
                    : "opacity-0"
                }`}
              >
                {isVideoVertical && item.poster && !mirrorVisible && (
                  <Image
                    src={item.poster}
                    alt=""
                    fill
                    aria-hidden="true"
                    quality={100}
                    unoptimized
                    loading="eager"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="video-mirror scale-150 object-cover opacity-60"
                  />
                )}

                {isVideoVertical && (
                  <video
                    ref={bgVideoRef}
                    src={item.videoUrl}
                    className="video-mirror absolute inset-0 h-full w-full scale-150 object-cover opacity-60"
                    playsInline
                    muted
                    loop
                    preload="auto"
                    onPlaying={() => handlePlaying(true)}
                    onError={handleMirrorError}
                    style={{ opacity: mirrorVisible ? undefined : 0 }}
                  />
                )}

                {/*
                 * Video principal.
                 * videoBlur se aplica aquí
                 * y no al espejo.
                 */}
                <video
                  ref={videoRef}
                  src={item.videoUrl}
                  className={`absolute inset-0 z-10 h-full w-full ${
                    isVideoVertical
                      ? "object-contain"
                      : "object-cover"
                  }`}
                  style={{
                    filter:
                      `blur(${item.videoBlur ?? 0}px)`,
                  }}
                  playsInline
                  muted
                  loop
                  preload="auto"
                  onLoadedMetadata={
                    handleLoadedMetadata
                  }
                  onPlaying={() => handlePlaying(false)}
                  onPause={
                    handleVideoPause
                  }
                  onError={
                    handleVideoError
                  }
                  onEnded={() => {
                    pauseBothVideos()
                  }}
                />
              </div>

              {/*
               * Poster inicial.
               */}
              {item.poster && (
                <div
                  className={`absolute inset-0 z-20 overflow-hidden rounded-t-[15px] bg-black transition-opacity duration-300 ease-out ${
                    videoVisible
                      ? "pointer-events-none opacity-0"
                      : "opacity-100"
                  }`}
                >
                  {isVideoVertical && (
                    <>
                      {/*
                       * Espejo del poster.
                       * No utiliza imageBlur
                       * ni videoBlur.
                       */}
                      <Image
                        src={item.poster}
                        alt=""
                        fill
                        aria-hidden="true"
                        quality={100}
                        unoptimized
                        loading="eager"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="video-mirror scale-150 object-cover opacity-60"
                      />

                      <div className="absolute inset-0 bg-black/20" />
                    </>
                  )}

                  {/*
                   * Imagen principal
                   * del poster.
                   */}
                  <Image
                    src={item.poster}
                    alt={item.title}
                    fill
                    quality={100}
                    unoptimized
                    loading="eager"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={
                      isVideoVertical
                        ? "object-contain"
                        : "object-cover"
                    }
                    style={{
                      filter:
                        `blur(${item.imageBlur ?? 0}px)`,
                    }}
                  />
                </div>
              )}
            </>
          )}

        {/*
         * Las cuatro imágenes normales.
         */}
        {item.type === "image" &&
          item.thumbnail && (
            <Image
              src={item.thumbnail}
              alt={item.title}
              fill
              quality={100}
              unoptimized
              loading="eager"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
              style={{
                filter:
                  `blur(${item.imageBlur ?? 0}px)`,
              }}
            />
          )}

        <div
          className={`pointer-events-none absolute inset-0 z-20 bg-linear-to-t from-[#0E0D0B]/95 via-[#0E0D0B]/15 to-transparent transition-opacity duration-300 ${
            item.type === "video" &&
            isPlaying &&
            videoVisible
              ? "opacity-0"
              : "opacity-100"
          }`}
        />

        {item.type === "video" && (
          <button
            type="button"
            aria-label={
              showPauseControl
                ? "Pausar video"
                : "Reproducir video"
            }
            aria-pressed={
              showPauseControl
            }
            onClick={
              handleVideoToggle
            }
            className="
              absolute
              left-1/2
              top-1/2
              z-30
              flex
              h-12
              w-17
              -translate-x-1/2
              -translate-y-1/2
              touch-manipulation
              cursor-pointer
              items-center
              justify-center
              rounded-xl
              border
              border-white/10
              bg-black/65
              p-0
              text-white
              shadow-[0_8px_22px_rgba(0,0,0,0.32)]
              outline-none
              focus-visible:ring-1
              focus-visible:ring-white/60
              focus-visible:ring-offset-2
              focus-visible:ring-offset-black
            "
          >
            {showPauseControl
              ? (
                <PauseIcon />
              )
              : (
                <PlayIcon />
              )}
          </button>
        )}

        <div className="pointer-events-none absolute inset-0 z-40 rounded-t-[15px] ring-1 ring-inset ring-gold/10" />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-px bg-linear-to-r from-transparent via-[#E6C17C]/35 to-transparent" />
      </div>

      <div className="relative px-5 py-4">
        <h3 className="mb-1 text-[21px] font-medium leading-7 tracking-wide text-[#E2DCD2]">
          {item.title}
        </h3>
        <p className={`${descriptionFont.className} text-[14px] leading-[22.75px] text-[#A6A39D]`}>
          {item.description}
        </p>
      </div>

      <div className="absolute right-4 top-4 z-50">
        <div className="h-1.5 w-1.5 rounded-full bg-gold/70 shadow-[0_0_8px_rgba(212,175,55,0.28)]" />
      </div>

      <div className="pointer-events-none absolute inset-0 z-40 rounded-[15px] shadow-[inset_0_1px_0_rgba(255,235,190,0.18),inset_1px_0_0_rgba(255,235,190,0.045)]" />
    </article>
  )
}

export function CatalogSection() {
  return (
    <section
      id="catalogo"
      className="relative px-6 py-20 md:py-32"
    >
      <div className="mx-auto mb-16 max-w-7xl text-center">
        <span
          className="mb-4 block text-[17px] font-semibold uppercase leading-4 tracking-[0.28em] text-[#E8C989] md:text-[18px] md:tracking-[0.34em] supports-[background-clip:text]:bg-linear-to-b supports-[background-clip:text]:from-[#FFF0C9] supports-[background-clip:text]:via-[#E8C989] supports-[background-clip:text]:to-[#C59C56] supports-[background-clip:text]:bg-clip-text supports-[background-clip:text]:text-transparent forced-colors:bg-none forced-colors:text-[CanvasText]!"
          style={{
            filter:
              "drop-shadow(0 1px 2px rgba(0,0,0,0.85)) drop-shadow(0 0 7px rgba(212,175,95,0.22)) drop-shadow(0 0 16px rgba(212,175,95,0.10))",
          }}
        >
          Catálogo
        </span>

        <h2 className="mb-6 text-3xl font-light tracking-wide text-foreground md:text-4xl lg:text-5xl">
          Contenido Exclusivo
        </h2>

        <div className="gold-line" />
      </div>

      <div className="mx-auto grid max-w-7xl auto-rows-fr grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3">
        {catalogItems.map(
          (item) => (
            <div
              key={item.id}
              className="h-full"
            >
              <CatalogCard
                item={item}
              />
            </div>
          )
        )}
      </div>
    </section>
  )
}