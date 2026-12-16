import { Laptop, CalendarClock, Target, TrendingUp } from 'lucide-react'

const pillars = [
  { icon: Laptop, title: '100% Virtual', text: 'Clases en vivo desde cualquier lugar, por Meet o Zoom. Sin traslados: solo necesitás conexión y ganas.' },
  { icon: CalendarClock, title: 'Horarios a medida', text: 'Agenda flexible adaptada a tu rutina laboral, escolar o personal. Si cambia tu semana, reprogramamos.' },
  { icon: Target, title: 'Enfoque personalizado', text: 'Material diseñado según tu nivel, tu industria o tu objetivo puntual. Nada de contenido genérico.' },
  { icon: TrendingUp, title: 'Resultados reales', text: 'Práctica conversacional desde la primera clase y seguimiento continuo para que midas tu avance.' },
]

export default function Pillars() {
  return (
    <section aria-labelledby="diferenciales" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 id="diferenciales" className="font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
            Un inglés que se adapta a tu vida
          </h2>
          <p className="mt-3 text-lg text-slate-700">Cuatro razones por las que nuestros alumnos sostienen el hábito y avanzan.</p>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-slate-200 bg-snow p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-royal text-white"><Icon size={24} aria-hidden="true" /></span>
              <h3 className="mt-5 text-lg font-bold text-navy-950">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
