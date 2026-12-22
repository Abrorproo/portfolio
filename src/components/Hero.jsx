import { nav, profile } from '../data.js'
import { Star, Button, wrap } from './ui.jsx'
import Portrait from './Portrait.jsx'

const headline = 'text-center font-display text-[17vw] uppercase leading-[1.08] lg:text-[12.5rem]'

function Badge() {
  const text = `${profile.status} • ${profile.status} • `
  return (
    <div aria-hidden="true" className="relative size-24 sm:size-28">
      <svg viewBox="0 0 100 100" className="size-full animate-turn">
        <circle cx="50" cy="50" r="50" fill="#222222" />
        <path id="badge-ring" d="M50 12a38 38 0 1 1-.01 0" fill="none" />
        <text fill="#d5ff2f" fontSize="9" fontWeight="600" style={{ textTransform: 'uppercase' }}>
          <textPath href="#badge-ring" textLength="236">{text}</textPath>
        </text>
      </svg>
      <Star className="absolute inset-0 m-auto size-8 text-lime" />
    </div>
  )
}

export default function Hero() {
  const lines = (
    <>
      {profile.headline[0]}
      <br />
      {profile.headline[1]}
    </>
  )

  return (
    <header className="bg-blue">
      <nav aria-label="Asosiy" className={`${wrap} flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-5`}>
        <a href="#" className="flex items-center gap-2 font-display text-2xl uppercase">
          <Star className="size-7 text-lime" />
          {profile.brand}
        </a>
        <ul className="order-3 flex w-full flex-wrap justify-between gap-x-2 text-[11px] font-semibold uppercase md:order-none md:w-auto md:gap-7">
          {nav.map(([href, label]) => (
            <li key={href}>
              <a href={href} className="inline-block py-2 hover:text-lime">{label}</a>
            </li>
          ))}
        </ul>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 text-xs font-semibold uppercase hover:text-lime">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <div className={`${wrap} pt-2`}>
        <p className="mb-2 text-center text-sm font-semibold tracking-wide uppercase">
          Salom, men {profile.fullName}
        </p>
        <div className="relative">
          <h1 className={`${headline} text-lime`}>{lines}</h1>
          {/* rasm ustidan ko‘rinadigan harf konturi */}
          <p aria-hidden="true" className={`${headline} pointer-events-none absolute inset-x-0 top-0 z-20 text-transparent [-webkit-text-stroke:1px_var(--color-lime)]`}>
            {lines}
          </p>
        </div>

        {/* rasm bo‘lsa, sarlavha ustiga chiqadi; monogramma sarlavhani yopmasligi kerak */}
        <div className={`relative z-10 grid items-center gap-8 pb-20 lg:grid-cols-[1fr_auto_1fr] ${profile.photo ? '-mt-[6vw] lg:-mt-24' : 'mt-8'}`}>
          <ul className="order-3 space-y-3 lg:order-1 lg:max-w-60">
            {profile.roles.map((role, i) => (
              <li key={role} className="border-b border-white/30 pb-3 font-display text-xl uppercase">
                <span className="mr-3 text-lime">0{i + 1}</span>
                {role}
              </li>
            ))}
          </ul>

          <div className="relative order-1 mx-auto w-[62vw] max-w-72 lg:order-2 lg:w-80 lg:max-w-none">
            <Portrait />
            <div className="absolute -right-6 -bottom-3 sm:-right-10">
              <Badge />
            </div>
          </div>

          <div className="order-2 lg:order-3 lg:max-w-72 lg:justify-self-end">
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-lime uppercase">
              <span aria-hidden="true" className="size-2 rounded-full bg-lime" />
              {profile.status}
            </p>
            <p className="mt-3 text-sm leading-relaxed">{profile.intro}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="#projects">Loyihalarim</Button>
              <Button href="#contact">Bog‘lanish</Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
