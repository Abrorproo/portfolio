import { profile, sections } from '../data.js'
import { Title, Star, wrap } from './ui.jsx'

// bo‘sh maydonlar ro‘yxatga kirmaydi
function contactList() {
  const telegram = profile.telegram.trim().replace(/^(https?:\/\/)?t\.me\//, '').replace(/^@/, '')
  const email = profile.email.trim()
  return [
    email && { label: 'Email', value: email, href: `mailto:${email}` },
    telegram && { label: 'Telegram', value: `@${telegram}`, href: `https://t.me/${telegram}` },
    { label: 'GitHub', value: 'github.com/abrorpro', href: profile.github },
    { label: 'Portfolio repozitoriyasi', value: 'abrorpro/portfolio', href: profile.repo },
  ].filter(Boolean)
}

export default function Footer() {
  return (
    <footer id="contact" className="pt-10">
      <div className={wrap}>
        <div className="flex flex-wrap items-center justify-between gap-6 bg-blue p-8 sm:p-12">
          <Title lines={sections.contact.title} />
          <Star className="size-24 animate-turn text-lime" />
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contactList().map((c) => {
            const external = c.href.startsWith('http')
            return (
              <li key={c.label}>
                <p className="text-[11px] font-semibold text-lime uppercase">{c.label}</p>
                <a href={c.href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className="inline-block py-1 text-sm break-all underline-offset-4 hover:underline">
                  {c.value} <span aria-hidden="true">↗</span>
                </a>
              </li>
            )
          })}
        </ul>
        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-white/20 pt-5 text-xs text-white/65">
          <p>© {new Date().getFullYear()} {profile.fullName}</p>
          <a href="#" className="hover:text-lime">↑ Yuqoriga</a>
        </div>
      </div>
      <p aria-hidden="true" className="mt-4 overflow-hidden text-center font-display text-[20vw] leading-[1.2] whitespace-nowrap text-transparent uppercase [-webkit-text-stroke:1px_var(--color-lime)]">
        {profile.brand}
      </p>
    </footer>
  )
}
