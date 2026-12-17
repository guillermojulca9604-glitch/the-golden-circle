import { Source_Serif_4 } from "next/font/google"

const numberFont =
  Source_Serif_4({
    subsets: ["latin"],
    weight: "300",
    display: "swap",
  })

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-transparent px-6 py-10 max-sm:px-4 max-sm:py-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(183,145,76,0.12) 15%, rgba(218,178,100,0.28) 38%, rgba(235,205,145,0.45) 50%, rgba(218,178,100,0.28) 62%, rgba(183,145,76,0.12) 85%, transparent 100%)",
        }}
      />

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row max-sm:gap-4">
        <div className="flex items-center gap-4 max-sm:gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-full text-[19px] font-medium text-[#E8C989] max-sm:h-9 max-sm:w-9 max-sm:text-[17px]"
            style={{
              background:
                "linear-gradient(145deg, #14120D 0%, #090806 100%) padding-box, linear-gradient(135deg, #C6A565 0%, #594626 35%, #372B19 55%, #A4864C 100%) border-box",
              border:
                "1px solid transparent",
              boxShadow:
                "0 3px 8px rgba(0,0,0,0.45), 0 0 14px rgba(218,178,100,0.09), inset 0 1px 0 rgba(255,235,190,0.08)",
              textShadow:
                "0 1px 2px rgba(0,0,0,0.85), 0 0 8px rgba(218,178,100,0.30)",
            }}
          >
            G
          </div>

          <span
            className="text-[16px] font-medium uppercase tracking-[0.3em] text-[#D9D0BF] max-sm:text-[13px] max-sm:tracking-[0.16em]"
            style={{
              textShadow:
                "0 1px 3px rgba(0,0,0,0.80), 0 0 10px rgba(232,201,137,0.09)",
            }}
          >
            The Golden Circle
          </span>
        </div>

        <p
          className="text-center text-[15px] text-[#A6A39D] max-sm:text-[13px] max-sm:leading-5"
          style={{
            textShadow:
              "0 1px 2px rgba(0,0,0,0.55)",
          }}
        >
          <span
            className={numberFont.className}
            style={{
              fontVariantNumeric:
                "lining-nums tabular-nums",
            }}
          >
            © 2026
          </span>{" "}
          The Golden Circle. Todos los derechos reservados.
        </p>

        <div className="flex gap-2">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#E8C989]"
            style={{
              boxShadow:
                "0 0 8px rgba(218,178,100,0.35)",
            }}
          />

          <span
            className="h-1.5 w-1.5 rounded-full bg-[#E8C989]/65"
            style={{
              boxShadow:
                "0 0 6px rgba(218,178,100,0.20)",
            }}
          />

          <span
            className="h-1.5 w-1.5 rounded-full bg-[#E8C989]/35"
            style={{
              boxShadow:
                "0 0 4px rgba(218,178,100,0.10)",
            }}
          />
        </div>
      </div>
    </footer>
  )
}