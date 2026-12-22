import { useState } from 'react'
import { profile, projects, sections } from '../data.js'
import { Label, Title, Button, wrap } from './ui.jsx'
import Modal from './Modal.jsx'
import CaseStudy from './CaseStudy.jsx'
import Thumb from './Thumb.jsx'
import TaskBoard from '../demos/TaskBoard.jsx'
import Store from '../demos/Store.jsx'
import Analytics, { sample } from '../demos/Analytics.jsx'

const text = sections.projects

export default function Projects() {
  const [open, setOpen] = useState(null)
  // do‘kon va panel holati oyna yopilganda ham saqlanadi (vazifalar localStorage’da)
  const [cart, setCart] = useState({})
  const [csv, setCsv] = useState(sample)

  const demo = {
    tasks: <TaskBoard />,
    store: <Store cart={cart} setCart={setCart} />,
    analytics: <Analytics csv={csv} setCsv={setCsv} />,
  }

  return (
    <section id="projects" className="border-t border-white/10 py-20">
      <div className={wrap}>
        <p className="mx-auto max-w-4xl text-center font-display text-3xl leading-snug uppercase sm:text-5xl">
          <span className="bg-blue box-decoration-clone px-2 text-lime">{text.statement[0]}</span>{' '}
          {text.statement[1]} <span className="text-lime">{text.statement[2]}</span>
        </p>

        <div className="mt-20">
          <Label>{text.label}</Label>
          <Title lines={text.title} />
          <p className="mt-4 max-w-md text-sm text-white/70">{text.note}</p>
        </div>

        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {projects.map((p) => (
            <li key={p.id} className="flex flex-col bg-card p-4">
              <Thumb id={p.id} />
              <ul aria-label="Texnologiyalar" className="mt-4 flex flex-wrap gap-x-3 text-[11px] font-semibold text-lime uppercase">
                {p.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <h3 className="mt-1 font-display text-2xl uppercase">{p.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-white/70">{p.text}</p>
              <div className="mt-auto pt-5">
                <Button aria-haspopup="dialog" aria-label={`${text.open}: ${p.title}`} onClick={() => setOpen(p)}>
                  {text.open}
                </Button>
              </div>
            </li>
          ))}
          <li className="on-light flex flex-col justify-center gap-6 bg-lime p-8 text-ink">
            <p className="font-display text-4xl leading-tight uppercase">{text.cta}</p>
            <div>
              <Button href={profile.github} className="hover:!bg-ink hover:!text-white">{text.ctaButton}</Button>
            </div>
          </li>
        </ul>
      </div>

      {open && (
        <Modal title={open.title} onClose={() => setOpen(null)}>
          <CaseStudy project={open} />
          {demo[open.id]}
        </Modal>
      )}
    </section>
  )
}
