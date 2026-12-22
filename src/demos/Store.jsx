import { useEffect, useRef, useState } from 'react'

// namunaviy mahsulotlar va narxlar
const products = [
  { id: 'mouse', name: 'Simsiz sichqoncha', cat: 'Texnika', price: 120000, color: '#161cc4', icon: '🖱️' },
  { id: 'keyboard', name: 'Mexanik klaviatura', cat: 'Texnika', price: 450000, color: '#222222', icon: '⌨️' },
  { id: 'shirt', name: 'Dasturchi futbolkasi', cat: 'Kiyim', price: 90000, color: '#d5ff2f', icon: '👕' },
  { id: 'cap', name: 'Kepka', cat: 'Kiyim', price: 60000, color: '#161cc4', icon: '🧢' },
  { id: 'mug', name: 'Kod yozuvchi krujkasi', cat: 'Ish stoli', price: 55000, color: '#d5ff2f', icon: '☕' },
  { id: 'note', name: 'Qoralama daftari', cat: 'Ish stoli', price: 30000, color: '#222222', icon: '📓' },
]
const ALL = 'Barchasi'
const categories = [ALL, ...new Set(products.map((p) => p.cat))]
const money = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so‘m`
// apostrofning har xil yozilishini bir xil qilamiz
const norm = (s) => s.toLowerCase().replace(/[‘’ʻʼ'`]/g, '')

const fields = [
  { id: 'name', label: 'Ismingiz', autoComplete: 'name', check: (v) => (v.trim().length >= 2 ? '' : 'Kamida 2 ta harf yozing') },
  {
    id: 'phone', label: 'Telefon raqami', type: 'tel', autoComplete: 'tel',
    check: (v) => (/^\+?[\d\s()-]+$/.test(v.trim()) && /^(998)?\d{9}$/.test(v.replace(/\D/g, '')) ? '' : 'Raqam 9 xonali bo‘lsin (masalan: +998 XX XXX XX XX)'),
  },
  { id: 'address', label: 'Yetkazish manzili', autoComplete: 'street-address', check: (v) => (v.trim().length >= 5 ? '' : 'Manzilni to‘liqroq yozing') },
]
const empty = { name: '', phone: '', address: '' }

const dark = 'min-h-11 cursor-pointer bg-blue px-5 text-xs font-semibold text-white uppercase hover:bg-ink disabled:cursor-not-allowed disabled:bg-zinc-500'
const step = 'size-9 cursor-pointer border border-ink/30 hover:bg-lime'
const input = 'min-h-11 w-full min-w-0 border border-ink/40 bg-white px-3 text-sm aria-invalid:border-red-700'

export default function Store({ cart, setCart }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(ALL)
  const [view, setView] = useState('shop') // shop | order | done
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [summary, setSummary] = useState(null)
  const root = useRef(null)
  const previous = useRef(view)

  // bosqich almashganda fokus yangi sarlavhaga o‘tadi
  useEffect(() => {
    if (previous.current !== view) root.current.querySelector('[data-step]').focus()
    previous.current = view
  }, [view])

  const list = products.filter((p) => (category === ALL || p.cat === category) && norm(p.name).includes(norm(query.trim())))
  const items = products.filter((p) => cart[p.id])
  const count = items.reduce((sum, p) => sum + cart[p.id], 0)
  const total = items.reduce((sum, p) => sum + cart[p.id] * p.price, 0)

  function change(product, delta) {
    // tugma yo‘qoladigan bo‘lsa, fokus savat sarlavhasiga o‘tadi
    if ((cart[product.id] ?? 0) + delta <= 0) root.current.querySelector('[data-cart]').focus()
    setCart((old) => ({ ...old, [product.id]: Math.min(99, Math.max(0, (old[product.id] ?? 0) + delta)) }))
    setMessage(delta > 0 ? `${product.name} savatga qo‘shildi` : `${product.name} savatdan olindi`)
  }

  function submit(e) {
    e.preventDefault()
    const found = Object.fromEntries(fields.map((f) => [f.id, f.check(form[f.id])]))
    setErrors(found)
    const bad = fields.find((f) => found[f.id])
    if (bad) return e.currentTarget.elements[bad.id].focus()
    setSummary({ name: form.name.trim(), count, total })
    setCart({})
    setForm(empty)
    setMessage('')
    setView('done')
  }

  return (
    <div ref={root} className="on-light bg-paper p-3 text-ink sm:p-5">
      <p className="bg-lime px-3 py-2 text-xs font-semibold">Bu namoyish do‘koni: haqiqiy buyurtma va to‘lov yo‘q, mahsulot va narxlar namunaviy.</p>

      {view === 'shop' && (
        <>
          <h3 data-step tabIndex={-1} className="mt-4 font-display text-2xl uppercase">Katalog</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Mahsulot qidirish" placeholder="Mahsulot qidirish" className={`${input} sm:max-w-60`} />
            <div role="group" aria-label="Kategoriya" className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={`min-h-11 cursor-pointer border px-3 text-xs font-semibold ${category === c ? 'border-ink bg-ink text-white' : 'border-ink/30 hover:bg-white'}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid items-start gap-4 lg:grid-cols-[1fr_18rem]">
            {list.length === 0 ? (
              <p className="bg-white p-5 text-sm">Hech narsa topilmadi. Boshqa so‘z yoki kategoriyani sinab ko‘ring.</p>
            ) : (
              <ul className="grid gap-3 min-[420px]:grid-cols-2 sm:grid-cols-3">
                {list.map((p) => (
                  <li key={p.id} className="flex flex-col gap-1 bg-white p-3">
                    <div aria-hidden="true" className="grid h-20 place-items-center text-3xl" style={{ background: p.color }}>{p.icon}</div>
                    <p className="mt-1 text-sm font-semibold">{p.name}</p>
                    <p className="mb-2 text-xs text-zinc-600">{money(p.price)}</p>
                    <button type="button" onClick={() => change(p, 1)} aria-label={`Savatga qo‘shish: ${p.name}`} className={`${dark} mt-auto !px-2`}>Savatga</button>
                  </li>
                ))}
              </ul>
            )}

            <div className="bg-white p-4">
              <h4 data-cart tabIndex={-1} className="font-display text-xl uppercase">Savat ({count})</h4>
              {items.length === 0 ? (
                <p className="mt-2 text-sm text-zinc-600">Savat bo‘sh.</p>
              ) : (
                <ul className="mt-2 divide-y divide-ink/10">
                  {items.map((p) => (
                    <li key={p.id} className="py-2 text-sm">
                      <p className="flex justify-between gap-2">
                        <span>{p.name}</span>
                        <b className="whitespace-nowrap">{money(p.price * cart[p.id])}</b>
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <button type="button" aria-label={`Kamaytirish: ${p.name}`} onClick={() => change(p, -1)} className={step}>−</button>
                        <b className="min-w-5 text-center">{cart[p.id]}</b>
                        <button type="button" aria-label={`Ko‘paytirish: ${p.name}`} onClick={() => change(p, 1)} className={step}>+</button>
                        <button type="button" aria-label={`O‘chirish: ${p.name}`} onClick={() => change(p, -cart[p.id])} className="ml-auto min-h-9 cursor-pointer text-xs underline">O‘chirish</button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              <p className="my-3 flex justify-between gap-2 border-t-2 border-ink pt-2 font-semibold">
                <span>Jami</span>
                <span data-total>{money(total)}</span>
              </p>
              <button type="button" disabled={!count} onClick={() => setView('order')} className={`${dark} w-full`}>Buyurtma berish</button>
            </div>
          </div>
        </>
      )}

      {view === 'order' && (
        <form noValidate onSubmit={submit} className="mt-4 max-w-md space-y-3">
          <h3 data-step tabIndex={-1} className="font-display text-2xl uppercase">Buyurtma shakli</h3>
          <p className="text-sm">{count} ta mahsulot, jami <b>{money(total)}</b></p>
          <p className="text-xs text-zinc-600">Haqiqiy ma’lumot kiritish shart emas — hech narsa yuborilmaydi va saqlanmaydi.</p>
          {fields.map((f) => (
            <div key={f.id}>
              <label htmlFor={`order-${f.id}`} className="text-xs font-semibold">{f.label}</label>
              <input
                id={`order-${f.id}`}
                name={f.id}
                type={f.type ?? 'text'}
                autoComplete={f.autoComplete}
                value={form[f.id]}
                maxLength={120}
                onChange={(e) => {
                  setForm({ ...form, [f.id]: e.target.value })
                  setErrors({ ...errors, [f.id]: '' })
                }}
                aria-invalid={errors[f.id] ? true : undefined}
                aria-describedby={errors[f.id] ? `error-${f.id}` : undefined}
                className={`${input} mt-1`}
              />
              {errors[f.id] && <p id={`error-${f.id}`} className="mt-1 text-xs font-semibold text-red-700">{errors[f.id]}</p>}
            </div>
          ))}
          <div className="flex flex-wrap gap-2 pt-1">
            <button type="submit" className={dark}>Tasdiqlash (namoyish)</button>
            <button type="button" onClick={() => setView('shop')} className="min-h-11 cursor-pointer border border-ink/40 px-4 text-xs font-semibold uppercase hover:bg-white">Katalogga qaytish</button>
          </div>
        </form>
      )}

      {view === 'done' && (
        <div className="mt-4 bg-white p-5">
          <h3 data-step tabIndex={-1} className="font-display text-2xl uppercase">Namoyish yakunlandi</h3>
          <p className="mt-2 text-sm">
            {summary.name}, shakl to‘g‘ri to‘ldirildi: {summary.count} ta mahsulot, {money(summary.total)}. Haqiqiy buyurtma yuborilmadi, to‘lov olinmadi va ma’lumotlaringiz saqlanmadi.
          </p>
          <button type="button" onClick={() => setView('shop')} className={`${dark} mt-4`}>Katalogga qaytish</button>
        </div>
      )}
      <p role="status" className="mt-2 min-h-5 text-xs text-zinc-600">{message}</p>
    </div>
  )
}
