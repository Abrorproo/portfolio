import { useEffect, useRef, useState } from 'react'

const KEY = 'abror.vazifalar.v1'
const columns = [
  { id: 'todo', name: 'Rejada' },
  { id: 'doing', name: 'Jarayonda' },
  { id: 'done', name: 'Bajarildi' },
]

// mahalliy vaqt bo‘yicha YYYY-MM-DD
function day(offset = 0) {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-')
}
const showDate = (iso) => iso.split('-').reverse().join('.')

function sampleState() {
  return {
    active: 1,
    nextId: 10,
    boards: [{ id: 1, name: 'Veb-ilova' }, { id: 2, name: 'O‘rganish' }],
    tasks: [
      { id: 3, board: 1, col: 'todo', title: 'Kirish sahifasini chizish', due: day(3) },
      { id: 4, board: 1, col: 'todo', title: 'Mobil ko‘rinishni tekshirish', due: day(-2) },
      { id: 5, board: 1, col: 'doing', title: 'Vazifa kartasi komponenti', due: day(1) },
      { id: 6, board: 1, col: 'done', title: 'Loyiha rejasini yozish', due: day(-4) },
      { id: 7, board: 2, col: 'todo', title: 'REST API mavzusini takrorlash', due: day(5) },
    ],
  }
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    const ok =
      saved?.boards?.length &&
      saved.boards.every((b) => typeof b?.name === 'string') &&
      Array.isArray(saved.tasks) &&
      saved.tasks.every((t) => typeof t?.title === 'string' && typeof t.due === 'string' && columns.some((c) => c.id === t.col))
    if (ok) return saved
  } catch {
    // xotira yopiq yoki buzilgan — namunadan boshlaymiz
  }
  return sampleState()
}

const field = 'min-h-11 min-w-0 border border-white/30 bg-black/30 px-3 text-sm'
const lime = 'min-h-11 cursor-pointer bg-lime px-5 text-xs font-semibold text-ink uppercase hover:bg-white'
const small = 'grid h-9 min-w-9 cursor-pointer place-items-center border border-ink/30 px-2 text-xs font-semibold hover:bg-lime'

export default function TaskBoard() {
  const [state, setState] = useState(load)
  const [title, setTitle] = useState('')
  const [due, setDue] = useState(() => day(2))
  const [boardName, setBoardName] = useState('')
  const [confirming, setConfirming] = useState(false)
  const [message, setMessage] = useState('')
  const [focusOn, setFocusOn] = useState(null)
  const root = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      // saqlab bo‘lmasa ham demo ishlayveradi
    }
  }, [state])

  // tugma joyi o‘zgarganda yoki yo‘qolganda fokus yo‘qolmasin
  useEffect(() => {
    if (focusOn) root.current.querySelector(focusOn.selector)?.focus()
  }, [focusOn])

  const today = day()
  const board = state.boards.find((b) => b.id === state.active) ?? state.boards[0]
  const tasks = state.tasks.filter((t) => t.board === board.id)
  const late = (t) => t.col !== 'done' && t.due !== '' && t.due < today

  function addTask(e) {
    e.preventDefault()
    const value = title.trim()
    if (!value) return setMessage('Vazifa nomini yozing')
    setState((s) => ({ ...s, nextId: s.nextId + 1, tasks: [...s.tasks, { id: s.nextId, board: board.id, col: 'todo', title: value, due }] }))
    setTitle('')
    setMessage(`“${value}” rejaga qo‘shildi`)
  }

  function addBoard(e) {
    e.preventDefault()
    const name = boardName.trim()
    if (!name) return setMessage('Doska nomini yozing')
    setState((s) => ({ ...s, nextId: s.nextId + 1, active: s.nextId, boards: [...s.boards, { id: s.nextId, name }] }))
    setBoardName('')
    setConfirming(false)
    setMessage(`“${name}” doskasi ochildi`)
  }

  function removeBoard() {
    if (!confirming) return setConfirming(true)
    setState((s) => {
      const boards = s.boards.filter((b) => b.id !== board.id)
      return { ...s, boards, active: boards[0].id, tasks: s.tasks.filter((t) => t.board !== board.id) }
    })
    setConfirming(false)
    setMessage(`“${board.name}” doskasi o‘chirildi`)
    setFocusOn({ selector: '[aria-pressed="true"]' })
  }

  function move(task, step) {
    const next = columns[columns.findIndex((c) => c.id === task.col) + step]
    setState((s) => ({ ...s, tasks: s.tasks.map((t) => (t.id === task.id ? { ...t, col: next.id } : t)) }))
    setMessage(`“${task.title}” — ${next.name}`)
    setFocusOn({ selector: `[data-task="${task.id}"]` })
  }

  function remove(task) {
    setState((s) => ({ ...s, tasks: s.tasks.filter((t) => t.id !== task.id) }))
    setMessage(`“${task.title}” o‘chirildi`)
    setFocusOn({ selector: '[data-new-task]' })
  }

  function reset() {
    setState(sampleState())
    setConfirming(false)
    setMessage('Namunaviy holat tiklandi')
  }

  return (
    <div ref={root} className="border border-white/15 bg-card p-3 sm:p-5">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Doskalar">
        {state.boards.map((b) => (
          <button
            key={b.id}
            type="button"
            aria-pressed={b.id === board.id}
            onClick={() => {
              setState((s) => ({ ...s, active: b.id }))
              setConfirming(false)
            }}
            className={`min-h-11 max-w-full cursor-pointer border px-4 text-xs font-semibold break-all uppercase ${b.id === board.id ? 'border-lime bg-lime text-ink' : 'border-white/30 hover:border-lime'}`}
          >
            {b.name}
          </button>
        ))}
        {state.boards.length > 1 && (
          <button type="button" onClick={removeBoard} onBlur={() => setConfirming(false)} className="min-h-11 cursor-pointer px-3 text-xs text-white/75 underline hover:text-white">
            {confirming ? 'Rostdan o‘chirilsinmi? Yana bosing' : 'Doskani o‘chirish'}
          </button>
        )}
      </div>

      <form onSubmit={addBoard} className="mt-2 flex flex-wrap gap-2">
        <input value={boardName} onChange={(e) => setBoardName(e.target.value)} maxLength={24} aria-label="Yangi doska nomi" placeholder="Yangi doska nomi" className={`${field} flex-1 sm:max-w-60`} />
        <button type="submit" className="min-h-11 cursor-pointer border border-white/40 px-4 text-xs font-semibold uppercase hover:border-lime">+ Doska</button>
      </form>

      <form onSubmit={addTask} className="mt-4 flex flex-wrap items-end gap-2 border-t border-white/15 pt-4">
        <label className="flex min-w-0 flex-1 basis-56 flex-col gap-1 text-xs">
          Vazifa
          <input data-new-task value={title} onChange={(e) => setTitle(e.target.value)} maxLength={60} placeholder="Nima qilish kerak?" className={field} />
        </label>
        <label className="flex flex-col gap-1 text-xs">
          Muddat
          <input type="date" value={due} onChange={(e) => setDue(e.target.value)} className={`${field} [color-scheme:dark]`} />
        </label>
        <button type="submit" className={lime}>Qo‘shish</button>
      </form>

      <p role="status" className="mt-2 min-h-5 text-xs text-lime">{message}</p>

      <div className="mt-2 grid gap-3 md:grid-cols-3">
        {columns.map((col, ci) => {
          const items = tasks.filter((t) => t.col === col.id)
          return (
            <section key={col.id} aria-label={col.name} data-col={col.id} className="on-light min-w-0 bg-paper p-3 text-ink">
              <h3 className="flex justify-between font-display text-lg uppercase">
                {col.name} <span className="text-blue">{items.length}</span>
              </h3>
              {items.length === 0 && <p className="mt-2 text-xs text-zinc-600">Vazifa yo‘q.</p>}
              <ul className="mt-2 space-y-2">
                {items.map((task) => (
                  <li key={task.id} className={`border-l-4 bg-white p-3 ${late(task) ? 'border-red-700' : 'border-blue'}`}>
                    <p className="text-sm font-semibold break-words">{task.title}</p>
                    <p className={`mt-1 text-xs ${late(task) ? 'font-semibold text-red-700' : 'text-zinc-600'}`}>
                      {task.due ? `Muddat: ${showDate(task.due)}` : 'Muddatsiz'}
                      {late(task) && ' — Muddati o‘tgan!'}
                    </p>
                    <div className="mt-2 flex gap-2">
                      {ci > 0 && (
                        <button type="button" data-task={task.id} onClick={() => move(task, -1)} aria-label={`Orqaga (${columns[ci - 1].name}): ${task.title}`} className={small}>←</button>
                      )}
                      {ci < columns.length - 1 && (
                        <button type="button" data-task={task.id} data-next onClick={() => move(task, 1)} aria-label={`Oldinga (${columns[ci + 1].name}): ${task.title}`} className={small}>→</button>
                      )}
                      <button type="button" onClick={() => remove(task)} aria-label={`O‘chirish: ${task.title}`} className={`${small} ml-auto`}>O‘chirish</button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
      <button type="button" onClick={reset} className="mt-3 min-h-11 cursor-pointer text-xs text-white/75 underline hover:text-white">Namunani tiklash</button>
    </div>
  )
}
