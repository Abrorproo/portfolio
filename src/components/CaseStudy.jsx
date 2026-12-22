const heading = 'text-xs font-semibold tracking-wide text-lime uppercase'

export default function CaseStudy({ project }) {
  return (
    <section aria-label="Qisqa tahlil" className="grid gap-5 border-b border-white/15 pb-6 text-sm leading-relaxed text-white/85 sm:grid-cols-2">
      <div>
        <h3 className={heading}>Vazifa</h3>
        <p className="mt-2">{project.task}</p>
      </div>
      <div>
        <h3 className={heading}>Imkoniyatlar</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-lime">
          {project.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
      <div className="sm:col-span-2">
        <h3 className={heading}>Yechim</h3>
        <p className="mt-2">{project.solution}</p>
        <p className="mt-2 text-white/65">Demo texnologiyalari: {project.tags.join(', ')}.</p>
      </div>
    </section>
  )
}
