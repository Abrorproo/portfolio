import { useEffect, useRef, useState } from 'react'
import { parse } from './parse.js'

export const sample = `Oy, Buyurtmalar
Yanvar, 42
Fevral, 55
Mart, 49
Aprel, 71
May, 64
Iyun, 88`

const HEIGHT = 260
const pad = { top: 24, right: 8, bottom: 30 }
const format = (n) => new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 }).format(n)
function short(n) {
  const a = Math.abs(n)
  const [div, unit] = a >= 1e12 ? [1e12, ' trln'] : a >= 1e9 ? [1e9, ' mlrd'] : a >= 1e6 ? [1e6, ' mln'] : a >= 1e4 ? [1e3, ' ming'] : [1, '']
  return `${+(n / div).toFixed(2)}${unit}`
}

// 0 ni o‘z ichiga olgan “chiroyli” o‘q qiymatlari
function ticks(values) {
  const min = Math.min(0, ...values)
  const max = Math.max(0, ...values)
  const raw = (max - min || 1) / 4
  const power = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 2.5, 5, 10].find((k) => k * power >= raw) * power
  const list = []
  for (let i = Math.floor(min / step); i <= Math.ceil((max || (min ? 0 : 1)) / step); i++) list.push(+(i * step).toPrecision(12))
  return list
}

// uchi 4px yumaloqlangan ustun (nol chizig‘idan boshlanadi)
function bar(x, width, zero, end) {
  const r = Math.min(4, width / 2, Math.abs(zero - end))
  const d = end < zero ? 1 : -1
  return `M${x} ${zero}V${end + d * r}Q${x} ${end} ${x + r} ${end}H${x + width - r}Q${x + width} ${end} ${x + width} ${end + d * r}V${zero}Z`
}

function Chart({ rows, type, unit }) {
  const box = useRef(null)
  const [width, setWidth] = useState(600)
  const [picked, setPicked] = useState(null)

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(200, entry.contentRect.width)))
    observer.observe(box.current)
    return () => observer.disconnect()
  }, [])

  const scale = ticks(rows.map((r) => r.value))
  const low = scale[0]
  const high = scale.at(-1)
  // chap chekka eng uzun o‘q yozuviga qarab kengayadi
  const left = Math.max(...scale.map((t) => short(t).length)) * 7 + 12
  const inner = width - left - pad.right
  const y = (v) => pad.top + ((high - v) / (high - low)) * (HEIGHT - pad.top - pad.bottom)
  const slot = inner / rows.length
  const x = (i) => left + slot * (i + 0.5)
  const every = Math.ceil(56 / slot)
  const active = picked !== null && picked < rows.length ? picked : null
  const top = rows.reduce((best, r, i) => (r.value > rows[best].value ? i : best), 0)
  const barWidth = Math.max(2, Math.min(36, slot - 2))

  function keys(e) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    setPicked((p) => (p === null ? 0 : Math.min(rows.length - 1, Math.max(0, p + step))))
  }

  return (
    <div ref={box} className="min-w-0">
      <svg
        width={width}
        height={HEIGHT}
        role="img"
        tabIndex={0}
        aria-label={`${unit} grafigi, ${rows.length} ta qiymat. Strelkalar bilan qiymatlarni ko‘ring.`}
        onKeyDown={keys}
        onBlur={() => setPicked(null)}
        onPointerLeave={() => setPicked(null)}
        className="block max-w-full text-[11px]"
      >
        {scale.map((t) => (
          <g key={t}>
            <line x1={left} x2={width - pad.right} y1={y(t)} y2={y(t)} stroke={t === 0 ? '#222222' : '#e4e4e7'} />
            <text x={left - 6} y={y(t) + 4} textAnchor="end" fill="#52525b">{short(t)}</text>
          </g>
        ))}
        {type === 'bar' ? (
          rows.map((r, i) => <path key={i} d={bar(x(i) - barWidth / 2, barWidth, y(0), y(r.value))} fill="#161cc4" opacity={active === null || active === i ? 1 : 0.45} />)
        ) : (
          <>
            <polyline points={rows.map((r, i) => `${x(i)},${y(r.value)}`).join(' ')} fill="none" stroke="#161cc4" strokeWidth="2" />
            {rows.map((r, i) => <circle key={i} cx={x(i)} cy={y(r.value)} r={active === i ? 6 : 4} fill="#161cc4" stroke="#fff" strokeWidth="2" />)}
          </>
        )}
        <text x={Math.min(width - 24, Math.max(left + 16, x(top)))} y={y(Math.max(0, rows[top].value)) - 8} textAnchor="middle" fill="#222222" fontWeight="600">
          {short(rows[top].value)}
        </text>
        {rows.map((r, i) => (
          <g key={i}>
            {i % every === 0 && (
              <text x={x(i)} y={HEIGHT - 10} textAnchor="middle" fill="#52525b">
                {r.label.length > 7 ? `${r.label.slice(0, 6)}…` : r.label}
              </text>
            )}
            <rect x={left + slot * i} y={0} width={slot} height={HEIGHT} fill="transparent" onPointerEnter={() => setPicked(i)} onPointerDown={() => setPicked(i)} />
          </g>
        ))}
      </svg>
      <p aria-live="polite" data-readout className="min-h-5 text-xs font-semibold break-words">
        {active === null ? 'Qiymatni ko‘rish: ustiga boring, bosing yoki strelkalarni ishlating.' : `${rows[active].label}: ${format(rows[active].value)}`}
      </p>
    </div>
  )
}

const toggle = 'min-h-11 cursor-pointer border px-4 text-xs font-semibold uppercase'

export default function Analytics({ csv, setCsv }) {
  const [type, setType] = useState('bar')
  const { rows, errors, header } = parse(csv)
  const unit = header?.[1] ?? 'Qiymat'
  const total = rows.reduce((sum, r) => sum + r.value, 0)
  const sorted = [...rows].sort((a, b) => a.value - b.value)
  const stats = rows.length
    ? [
        ['Jami', format(total)],
        ['O‘rtacha', format(total / rows.length)],
        ['Eng katta', format(sorted.at(-1).value), sorted.at(-1).label],
        ['Eng kichik', format(sorted[0].value), sorted[0].label],
      ]
    : []

  return (
    <div className="on-light bg-paper p-3 text-ink sm:p-5">
      <p className="bg-lime px-3 py-2 text-xs font-semibold">
        {csv === sample ? 'Namunaviy ma’lumot — haqiqiy ko‘rsatkichlar emas.' : 'Siz o‘zgartirgan ma’lumot. U faqat shu brauzerda qayta ishlanadi.'}
      </p>

      <div className="mt-4 grid gap-4 lg:grid-cols-[16rem_1fr]">
        <div className="min-w-0">
          <label htmlFor="csv" className="font-display text-xl uppercase">Xom ma’lumot</label>
          <p id="csv-help" className="text-xs text-zinc-600">Har qatorda: nom, son. CSV’dan nusxa qo‘yish mumkin.</p>
          <textarea
            id="csv"
            value={csv}
            onChange={(e) => setCsv(e.target.value)}
            rows={9}
            maxLength={4000}
            spellCheck={false}
            aria-describedby="csv-help"
            aria-invalid={errors.length > 0 || undefined}
            className="mt-2 w-full border border-ink/40 bg-white p-3 font-mono text-sm"
          />
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setCsv(sample)} className={`${toggle} border-ink/40 hover:bg-white`}>Namunani tiklash</button>
            <button type="button" onClick={() => setCsv('')} className={`${toggle} border-ink/40 hover:bg-white`}>Tozalash</button>
          </div>
          {errors.length > 0 && (
            <div role="alert" className="mt-3 border-l-4 border-red-700 bg-white p-3 text-xs">
              <p className="font-semibold text-red-700">{errors.length} ta qator hisobga olinmadi:</p>
              <ul className="mt-1 space-y-1 break-words">
                {errors.slice(0, 4).map((e) => <li key={e}>{e}</li>)}
                {errors.length > 4 && <li>…va yana {errors.length - 4} ta</li>}
              </ul>
            </div>
          )}
        </div>

        <div className="min-w-0">
          {rows.length === 0 ? (
            <p className="bg-white p-6 text-sm">Grafik uchun kamida bitta to‘g‘ri qator kiriting, masalan: <code>Yanvar, 42</code></p>
          ) : (
            <>
              <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {stats.map(([term, value, note], i) => (
                  <div key={term} className={`min-w-0 p-3 ${i === 0 ? 'bg-blue text-white' : 'bg-white'}`}>
                    <dt className="text-[11px] font-semibold uppercase">{term}</dt>
                    <dd className={`font-display break-words ${value.length > 11 ? 'text-lg' : 'text-2xl'}`}>{value}</dd>
                    {note && <dd className="truncate text-[11px] text-zinc-600">{note}</dd>}
                  </div>
                ))}
              </dl>
              <div className="mt-2 bg-white p-3">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg break-all uppercase">{unit}</h3>
                  <div role="group" aria-label="Grafik turi" className="flex gap-2">
                    {[['bar', 'Ustunli'], ['line', 'Chiziqli']].map(([id, name]) => (
                      <button key={id} type="button" aria-pressed={type === id} onClick={() => setType(id)} className={`${toggle} ${type === id ? 'border-ink bg-ink text-white' : 'border-ink/30 hover:bg-paper'}`}>{name}</button>
                    ))}
                  </div>
                </div>
                <Chart rows={rows} type={type} unit={unit} />
              </div>
              <details className="mt-2 bg-white p-3 text-sm">
                <summary className="cursor-pointer font-semibold">Jadval ko‘rinishi</summary>
                <table className="mt-2 w-full table-fixed text-left">
                  <thead>
                    <tr className="border-b-2 border-ink">
                      <th scope="col" className="py-1 break-words">{header?.[0] ?? 'Nom'}</th>
                      <th scope="col" className="py-1 text-right break-words">{unit}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r, i) => (
                      <tr key={i} className="border-b border-ink/10">
                        <td className="py-1 break-words">{r.label}</td>
                        <td className="py-1 text-right break-words tabular-nums">{format(r.value)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </details>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
