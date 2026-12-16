import { Globe2, ClipboardCheck, Layers } from 'lucide-react'
import { whatsappLink } from '../config/siteConfig'
import { UnionCross } from './Brand'

const points = [
  { icon: Globe2, title: 'Flexibilidad para equipos remotos', text: 'Grupos en distintos husos y turnos, con horarios que respetan la operación de tu empresa.' },
  { icon: ClipboardCheck, title: 'Diagnóstico inicial sin cargo', text: 'Medimos el nivel de cada integrante y definimos objetivos claros antes de empezar.' },
  { icon: Layers, title: 'Planes a medida', text: 'Contenido alineado a tu industria, con reportes de avance para RRHH y líderes de equipo.' },
]

export default function Business() {
  return (
    <section id="empresas" aria-labelledby="empresas-titulo" className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-20">
      <UnionCross className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 opacity-[0.12]" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#FF5A72]">Para empresas</p>
          <h2 id="empresas-titulo" className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Inglés para tu equipo, sin frenar la operación
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-300">
            Pensado para áreas de RRHH y líderes que necesitan capacitar a su gente con resultados medibles y sin complicaciones logísticas.
          </p>
          <a href={whatsappLink('Hola! Quiero solicitar una propuesta corporativa de inglés para mi empresa.')} target="_blank" rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full bg-crimson px-7 py-3.5 font-semibold text-white transition hover:bg-crimson-dark">
            Solicitar propuesta corporativa
          </a>
        </div>
        <ul className="grid gap-4 lg:col-span-3">
          {points.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-royal text-white"><Icon size={24} aria-hidden="true" /></span>
              <div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-1 text-slate-300">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
