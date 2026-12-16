import { CalendarClock, Globe, Users, User, Video, CheckCircle2 } from 'lucide-react'
import { WhatsAppIcon, UnionCross } from './Brand'
import { whatsappLink } from '../config/siteConfig'

function ClockFace() {
  return (
    <svg viewBox="0 0 200 200" className="h-44 w-44 sm:h-52 sm:w-52" role="img" aria-label="Reloj animado">
      <circle cx="100" cy="100" r="92" fill="#fff" stroke="#012169" strokeWidth="8" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1="100" y1="16" x2="100" y2={i % 3 === 0 ? 30 : 24} stroke="#00103A" strokeWidth={i % 3 === 0 ? 4 : 2}
          strokeLinecap="round" transform={`rotate(${i * 30} 100 100)`} />
      ))}
      <g className="clock-hour"><line x1="100" y1="100" x2="100" y2="58" stroke="#00103A" strokeWidth="6" strokeLinecap="round" /></g>
      <g className="clock-minute"><line x1="100" y1="100" x2="100" y2="36" stroke="#C8102E" strokeWidth="4" strokeLinecap="round" /></g>
      <circle cx="100" cy="100" r="7" fill="#012169" />
    </svg>
  )
}

const badges = [
  { icon: Globe, label: '100% virtual', sub: 'Meet o Zoom' },
  { icon: CalendarClock, label: 'Horarios a medida', sub: 'Mañana, tarde o noche' },
  { icon: User, label: 'Individuales', sub: 'Atención 1 a 1' },
  { icon: Users, label: 'Grupales', sub: 'Por nivel y objetivo' },
]

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-snow">
      <UnionCross className="pointer-events-none absolute -right-28 -top-28 h-[28rem] w-[28rem] opacity-[0.07]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-semibold text-royal ring-1 ring-slate-200">
            <Video size={16} aria-hidden="true" /> Clases en vivo, desde donde estés
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-navy-950 sm:text-5xl lg:text-6xl">
            Aprendé inglés a tu ritmo, <span className="text-royal">100% online</span>.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-700">
            Clases virtuales en vivo, con enfoque práctico y horarios a medida. Vos elegís cuándo, nosotros armamos el plan para que hables con confianza.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappLink('Hola! Quiero agendar una entrevista para empezar a aprender inglés.')} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-crimson px-7 py-3.5 font-semibold text-white shadow-lg shadow-red-600/20 transition hover:bg-crimson-dark">
              <WhatsAppIcon size={20} /> Agendar entrevista por WhatsApp
            </a>
            <a href="#test"
              className="inline-flex items-center justify-center rounded-full border-2 border-royal px-7 py-3.5 font-semibold text-royal transition hover:bg-royal hover:text-white">
              Hacer test de nivel rápido
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700">
            {['Primera entrevista sin cargo', 'Material a tu medida', 'Seguimiento continuo'].map((t) => (
              <li key={t} className="flex items-center gap-1.5"><CheckCircle2 size={16} className="text-royal" aria-hidden="true" />{t}</li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="rounded-3xl bg-navy-950 p-6 shadow-2xl shadow-slate-900/20 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-300">Tu próxima clase</span>
              <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" /> En vivo
              </span>
            </div>
            <div className="my-6 flex justify-center"><ClockFace /></div>
            <p className="text-center font-display text-xl font-bold text-white">Es la hora de tu inglés</p>
            <p className="mt-1 text-center text-sm text-slate-300">Elegís el horario que mejor te quede.</p>
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-3">
            {badges.map(({ icon: Icon, label, sub }) => (
              <li key={label} className="flex items-start gap-3 rounded-2xl bg-white p-3.5 shadow-sm ring-1 ring-slate-200">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-royal-soft text-royal"><Icon size={18} aria-hidden="true" /></span>
                <span>
                  <span className="block text-sm font-bold text-navy-950">{label}</span>
                  <span className="block text-xs text-slate-600">{sub}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
