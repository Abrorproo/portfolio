import { sections, skills } from '../data.js'
import { Label, Title, wrap } from './ui.jsx'

export default function Skills() {
  return (
    <section id="skills" className={`${wrap} py-20`}>
      <Label>{sections.skills.label}</Label>
      <Title lines={sections.skills.title} />
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {skills.map(({ group, items }, i) => (
          <li key={group} className={`flex flex-col gap-6 p-6 ${i === 1 ? 'bg-blue' : 'bg-card'}`}>
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-3xl uppercase">{group}</h3>
              <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-lime font-display text-ink">0{i + 1}</span>
            </div>
            <ul className="mt-auto">
              {items.map((item) => (
                <li key={item} className="flex items-center justify-between border-t border-white/20 py-2.5 text-sm">
                  {item}
                  <span aria-hidden="true" className="text-lime">↗</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
