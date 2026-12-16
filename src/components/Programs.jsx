import { GraduationCap, Building2, Briefcase, MessagesSquare, Plane, Sparkles, ArrowRight, Check } from 'lucide-react'
import { whatsappLink } from '../config/siteConfig'

const programs = [
  {
    icon: GraduationCap, title: 'Apoyo Escolar', audience: 'Alumnos de primaria y secundaria',
    items: ['Ayuda con tareas y trabajos prácticos', 'Preparación de exámenes y recuperatorios', 'Refuerzo de gramática y vocabulario'],
    span: 'lg:col-span-2',
  },
  {
    icon: Building2, title: 'Grupos de Empresas', audience: 'Equipos corporativos y áreas de RRHH',
    items: ['Capacitación in-company 100% virtual', 'Grupos armados por nivel', 'Reportes de avance periódicos'],
    featured: true,
  },
  {
    icon: Briefcase, title: 'Business English', audience: 'Profesionales y mandos medios',
    items: ['Reuniones y presentaciones', 'Correos ejecutivos', 'Negociación y small talk'],
  },
  {
    icon: MessagesSquare, title: 'Interview English', audience: 'Quienes buscan un nuevo trabajo',
    items: ['Simulación de preguntas (role-play)', 'Vocabulario técnico de tu área', 'Feedback para mejorar tu respuesta'],
  },
  {
    icon: Plane, title: 'Travel English', audience: 'Viajeros que quieren moverse con autonomía',
    items: ['Aeropuertos y hoteles', 'Restaurantes y transporte', 'Situaciones reales de viaje'],
  },
  {
    icon: Sparkles, title: 'Clases Personalizadas', audience: 'Vocabulario específico, 1 a 1',
    items: ['Tecnología, finanzas, salud o legal', 'Exposiciones y objetivos puntuales', 'Plan diseñado para tu necesidad'],
    span: 'lg:col-span-2',
  },
]

export default function Programs() {
  return (
    <section id="programas" aria-labelledby="programas-titulo" className="bg-snow py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 id="programas-titulo" className="font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">Programas para cada objetivo</h2>
          <p className="mt-3 text-lg text-slate-700">Elegí el que mejor encaje. Si no ves tu caso, lo armamos a medida.</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {programs.map(({ icon: Icon, title, audience, items, span = '', featured }) => (
            <article key={title}
              className={`flex flex-col rounded-3xl p-6 ring-1 transition hover:-translate-y-1 hover:shadow-xl ${span} ${
                featured ? 'bg-royal text-white ring-royal' : 'bg-white text-navy-950 ring-slate-200'}`}>
              <span className={`grid h-12 w-12 place-items-center rounded-xl ${featured ? 'bg-white/15 text-white' : 'bg-royal-soft text-royal'}`}>
                <Icon size={24} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className={`mt-1 text-sm font-medium ${featured ? 'text-slate-200' : 'text-royal'}`}>{audience}</p>
              <ul className="mt-4 flex-1 space-y-2 text-sm">
                {items.map((it) => (
                  <li key={it} className="flex gap-2">
                    <Check size={16} className={`mt-0.5 shrink-0 ${featured ? 'text-slate-300' : 'text-crimson'}`} aria-hidden="true" />
                    <span className={featured ? 'text-white' : 'text-slate-700'}>{it}</span>
                  </li>
                ))}
              </ul>
              <a href={whatsappLink(`Hola! Me interesa el programa "${title}". ¿Me pasan información y horarios disponibles?`)}
                target="_blank" rel="noopener noreferrer"
                className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold ${featured ? 'text-white hover:underline' : 'text-crimson-dark hover:underline'}`}>
                Consultar por este programa <ArrowRight size={16} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
