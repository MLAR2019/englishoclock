import { WhatsAppIcon } from './Brand'
import { whatsappLink } from '../config/siteConfig'
import { UnionCross } from './Brand'

export default function FinalCTA() {
  return (
    <section aria-labelledby="cta-titulo" className="bg-white px-4 pb-16 sm:px-6 sm:pb-20">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-royal px-6 py-14 text-center text-white sm:px-12">
        <UnionCross className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 opacity-20" />
        <h2 id="cta-titulo" className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">¿Cuándo es tu hora de empezar?</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-slate-200">Escribinos y consultá la disponibilidad horaria. Te respondemos con opciones a tu medida.</p>
        <a href={whatsappLink('Hola! Quiero consultar disponibilidad horaria para empezar clases de inglés.')} target="_blank" rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-crimson px-8 py-4 font-semibold text-white shadow-lg transition hover:bg-crimson-dark">
          <WhatsAppIcon size={20} /> Consultar disponibilidad
        </a>
      </div>
    </section>
  )
}
