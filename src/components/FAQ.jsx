import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  { q: '¿Cómo se coordinan los horarios a medida?', a: 'En la entrevista inicial nos contás tu disponibilidad semanal y armamos un cronograma fijo que se ajuste a tu rutina. Si surge un imprevisto, podés reprogramar una clase con aviso previo.' },
  { q: '¿Qué plataforma se usa para las clases?', a: 'Las clases son en vivo por Google Meet o Zoom, según tu preferencia. No hace falta instalar nada complejo: solo un dispositivo con cámara, micrófono e internet.' },
  { q: '¿Hay que comprar libros o materiales?', a: 'No. Armamos el material según tu nivel y objetivo y te lo compartimos de forma digital, sin costo adicional.' },
  { q: '¿Cómo funciona la modalidad para empresas?', a: 'Hacemos un diagnóstico inicial sin cargo, agrupamos al equipo por nivel, definimos horarios compatibles con la operación y enviamos reportes de avance periódicos a RRHH o al líder del equipo.' },
  { q: '¿Hace falta tener conocimientos previos?', a: 'No. Recibimos desde principiantes absolutos hasta niveles avanzados. Evaluamos tu punto de partida y construimos el plan desde ahí.' },
  { q: '¿Las clases son individuales o grupales?', a: 'Ambas opciones. Podés cursar 1 a 1 o sumarte a un grupo reducido por nivel y objetivo. Te recomendamos la mejor según tu caso.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" aria-labelledby="faq-titulo" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 id="faq-titulo" className="text-center font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">Preguntas frecuentes</h2>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className="rounded-2xl border border-slate-200 bg-snow">
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} id={`faq-btn-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-navy-950">
                    {f.q}
                    <ChevronDown size={20} className={`shrink-0 text-royal transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                </h3>
                <div id={`faq-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} hidden={!isOpen} className="px-5 pb-5 text-slate-700">{f.a}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
