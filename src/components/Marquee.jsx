import { marquee } from '../data.js'
import { Star } from './ui.jsx'

export default function Marquee() {
  return (
    <div aria-hidden="true" className="relative z-20 -mx-4 -mt-6 -rotate-2 overflow-hidden bg-lime py-3 text-ink">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex items-center">
            {[...marquee, ...marquee].map((word, i) => (
              <li key={i} className="flex items-center gap-6 pr-6 font-display text-3xl whitespace-nowrap uppercase">
                {word}
                <Star className="size-5" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
