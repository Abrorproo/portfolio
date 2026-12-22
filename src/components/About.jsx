import { about } from '../data.js'
import { Label, Title, Button, Star, wrap } from './ui.jsx'

export default function About() {
  return (
    <section id="about" className="on-light -mt-6 bg-paper pt-28 pb-20 text-ink">
      <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
        <div>
          <Label dark>{about.label}</Label>
          <Title lines={about.title} />
          {about.paragraphs.map((p) => (
            <p key={p} className="mt-5 text-sm leading-relaxed text-zinc-700">{p}</p>
          ))}
          <div className="mt-8">
            <Button href="#projects">Loyihalarni ko‘rish</Button>
          </div>
        </div>

        <div className="space-y-6">
          <dl className="grid gap-4 min-[420px]:grid-cols-2">
            {about.facts.map(([term, value], i) => (
              <div key={term} className={`p-5 ${i % 3 === 0 ? 'bg-blue text-white' : 'bg-white'}`}>
                <dt className="text-xs font-semibold uppercase">{term}</dt>
                <dd className="mt-2 font-display text-2xl leading-tight uppercase">{value}</dd>
              </div>
            ))}
          </dl>
          <ol className="space-y-3">
            {about.steps.map((step) => (
              <li key={step} className="flex items-center gap-3 border-b border-ink/20 pb-3 font-display text-lg uppercase">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-lime">
                  <Star className="size-4" />
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
