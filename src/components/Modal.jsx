import { useEffect, useId, useRef } from 'react'

const focusable = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'

// Native <dialog>: showModal() orqa fonni bloklaydi; Tab esa oyna ichida aylanadi.
export default function Modal({ title, onClose, children }) {
  const ref = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement
    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    if (!dialog.open) dialog.showModal()
    dialog.querySelector('[data-close]').focus()
    dialog.scrollTop = 0

    return () => {
      document.documentElement.style.overflow = overflow
      if (dialog.open) dialog.close()
      opener?.focus({ preventScroll: true })
    }
  }, [])

  function trap(e) {
    if (e.key !== 'Tab') return
    const items = [...ref.current.querySelectorAll(focusable)].filter((el) => el.getClientRects().length)
    const first = items[0]
    const last = items.at(-1)
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onKeyDown={trap}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      // close hodisasi kechikib kelishi mumkin — faqat rostdan yopilgan bo‘lsa ishlaymiz
      onClose={(e) => !e.currentTarget.open && onClose()}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto max-h-[94dvh] w-[min(60rem,calc(100%-1rem))] max-w-none overflow-y-auto overscroll-contain border border-lime/50 bg-ink p-0 text-white backdrop:bg-black/80"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-white/15 bg-blue px-4 py-3 sm:px-6">
        <h2 id={titleId} className="font-display text-xl uppercase sm:text-2xl">{title}</h2>
        <button
          type="button"
          data-close
          onClick={onClose}
          aria-label="Oynani yopish"
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-lime text-lg text-ink hover:bg-white"
        >
          ✕
        </button>
      </div>
      <div className="space-y-6 p-3 sm:p-6">{children}</div>
    </dialog>
  )
}
