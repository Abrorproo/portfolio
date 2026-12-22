// loyiha kartasi uchun bezak rasm (CSS bilan chizilgan)
const box = 'grid aspect-[16/10] w-full place-items-center overflow-hidden p-4 sm:p-6'

export default function Thumb({ id }) {
  if (id === 'tasks') {
    return (
      <div aria-hidden="true" className={`${box} bg-blue`}>
        <div className="grid w-full max-w-sm grid-cols-3 gap-2">
          {[2, 3, 1].map((n, col) => (
            <div key={col} className="self-start bg-white/15 p-2">
              <div className="mb-2 h-2 w-1/2 bg-lime" />
              {Array.from({ length: n }, (_, i) => (
                <div key={i} className="mt-2 space-y-1.5 bg-white p-2">
                  <div className="h-1.5 w-4/5 bg-ink/70" />
                  <div className="h-1.5 w-1/2 bg-ink/25" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    )
  }
  if (id === 'store') {
    return (
      <div aria-hidden="true" className={`${box} bg-paper`}>
        <div className="grid w-full max-w-sm grid-cols-3 gap-3">
          {['bg-blue', 'bg-lime', 'bg-ink'].map((color) => (
            <div key={color} className="bg-white p-2 shadow">
              <div className={`aspect-square ${color}`} />
              <div className="mt-2 h-1.5 w-4/5 bg-ink/60" />
              <div className="mt-1.5 h-4 bg-ink" />
            </div>
          ))}
        </div>
      </div>
    )
  }
  return (
    <div aria-hidden="true" className={`${box} bg-lime`}>
      <div className="flex h-full w-full max-w-sm items-end gap-3 border-b-2 border-ink px-2">
        {[42, 58, 50, 74, 66, 92].map((h) => (
          <div key={h} className="flex-1 rounded-t bg-blue" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  )
}
