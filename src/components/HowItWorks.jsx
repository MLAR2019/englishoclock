const steps = [
  { n: '1', title: 'Nos contás tu objetivo', text: 'Charlamos por WhatsApp sobre qué querés lograr y en qué horarios podés cursar.' },
  { n: '2', title: 'Evaluamos tu nivel', text: 'Hacemos una breve entrevista, medimos tu nivel y armamos tu plan a medida.' },
  { n: '3', title: 'Empezás tus clases', text: 'Te conectás en vivo, 100% virtual, y comenzás a practicar desde el primer día.' },
]

export default function HowItWorks() {
  return (
    <section id="como-funciona" aria-labelledby="como-titulo" className="bg-snow py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="como-titulo" className="text-center font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">Cómo empezar en 3 pasos</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="relative rounded-3xl bg-white p-7 ring-1 ring-slate-200">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-crimson font-display text-xl font-extrabold text-white">{s.n}</span>
              <h3 className="mt-5 text-xl font-bold text-navy-950">{s.title}</h3>
              <p className="mt-2 text-slate-700">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
