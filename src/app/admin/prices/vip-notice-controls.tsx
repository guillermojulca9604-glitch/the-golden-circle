"use client"

import { useRef, useState, type FormEvent } from "react"

type Notice = {
  message: string
  visible: boolean
}

type Props = {
  initialNotice: Notice
  updateNoticeAction: (
    value: string | boolean
  ) => Promise<Notice>
}

export function VipNoticeControls({
  initialNotice,
  updateNoticeAction,
}: Props) {
  const [saved, setSaved] =
    useState(initialNotice.message)

  const [text, setText] =
    useState(initialNotice.message)

  const [visible, setVisible] =
    useState(initialNotice.visible)

  const [pending, setPending] =
    useState<"save" | "toggle" | null>(null)

  const [error, setError] =
    useState("")

  const lock = useRef(false)

  const busy =
    pending !== null

  const changed =
    text !== saved

  const canSave =
    !busy &&
    !!text.trim() &&
    text.trim() !== saved

  /*
   * Guardar el texto o cambiar la visibilidad.
   * Ambas operaciones son independientes.
   */
  async function update(
    kind: "save" | "toggle"
  ) {
    if (
      lock.current ||
      (kind === "save" && !canSave)
    ) {
      return
    }

    lock.current = true

    setPending(kind)
    setError("")

    try {
      const result =
        await updateNoticeAction(
          kind === "save"
            ? text.trim()
            : !visible
        )

      setVisible(result.visible)

      if (kind === "save") {
        setSaved(result.message)
        setText(result.message)
      }
    } catch {
      setError(
        kind === "save"
          ? "No se pudo guardar el texto."
          : "No se pudo cambiar el estado del aviso."
      )
    } finally {
      lock.current = false
      setPending(null)
    }
  }

  /*
   * Guardar únicamente el texto.
   */
  function handleSave(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    void update("save")
  }

  return (
    <section className="mt-8 w-full">
      <form onSubmit={handleSave} noValidate>
        <div className="min-w-0 rounded-[20px] border border-gold/20 bg-black px-5 pb-5 pt-6 sm:px-6">

          {/* ESTADO Y TÍTULO */}

          <div className="relative flex min-h-6 flex-wrap items-center justify-center gap-3">
            <span
              role="status"
              className="inline-flex items-center gap-2 whitespace-nowrap text-[13px] font-medium text-muted-foreground sm:absolute sm:left-0 sm:text-sm"
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 shrink-0 rounded-full ${
                  visible
                    ? "bg-gold"
                    : "bg-foreground/30"
                }`}
              />

              {visible
                ? "Activado"
                : "Desactivado"}
            </span>

            <h2 className="text-center text-[17px] font-medium tracking-[-0.01em] text-foreground">
              Aviso de los planes
            </h2>
          </div>

          {/* TEXTO DEL AVISO */}

          <label className="mt-6 flex min-w-0 flex-col gap-2">
            <span className="text-[13px] font-medium text-foreground/85">
              Texto del aviso
            </span>

            <textarea
              rows={1}
              value={text}
              disabled={busy}
              onChange={(event) => {
                setText(event.target.value)
                setError("")
              }}
              className="min-h-12 w-full min-w-0 resize-none rounded-xl border border-gold/25 bg-black px-4 py-3 text-sm leading-5 text-foreground outline-none transition-[border-color,box-shadow] duration-200 [field-sizing:content] [overflow-wrap:anywhere] focus:border-gold/65 focus:shadow-[0_0_0_2px_rgba(197,159,85,0.08)] disabled:opacity-60"
            />
          </label>
        </div>

        {/* BOTONES */}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 px-1">

          {/* GUARDAR Y CANCELAR */}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={!canSave}
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-gold/35 bg-gold/5 px-5 py-3 text-sm font-medium text-gold transition-[background-color,border-color,opacity] duration-200 hover:border-gold/60 hover:bg-gold/10 disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-gold/15 disabled:bg-transparent disabled:text-gold/35"
            >
              {pending === "save"
                ? "Guardando..."
                : "Guardar cambios"}
            </button>

            {changed && (
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setText(saved)
                  setError("")
                }}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-foreground/20 bg-black px-5 py-3 text-sm text-foreground/70 transition hover:border-foreground/40 hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
              >
                Cancelar cambios
              </button>
            )}
          </div>

          {/* ACTIVAR Y DESACTIVAR AVISO */}

          <button
            type="button"
            disabled={busy}
            onClick={() => void update("toggle")}
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-gold/40 bg-black px-5 py-3 text-sm font-medium text-gold transition hover:border-gold/70 hover:bg-gold/5 disabled:pointer-events-none disabled:opacity-40"
          >
            {visible
              ? "Desactivar aviso"
              : "Activar aviso"}
          </button>
        </div>

        {/* ÚNICAMENTE ERRORES */}

        {error && (
          <p
            role="alert"
            className="mt-4 px-1 text-sm text-red-400"
          >
            {error}
          </p>
        )}
      </form>
    </section>
  )
}