import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo, WhatsAppIcon } from './Brand'
import { whatsappLink } from '../config/siteConfig'

export const navLinks = [
  { href: '#programas', label: 'Programas' },
  { href: '#empresas', label: 'Empresas' },
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#test', label: 'Test rápido' },
  { href: '#faq', label: 'Preguntas frecuentes' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const cta = whatsappLink('Hola! Quiero consultar horarios disponibles para las clases de inglés.')

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#inicio" aria-label="English O'Clock, inicio"><Logo /></a>

        <ul className="hidden items-center gap-6 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm font-medium text-slate-700 transition hover:text-royal">{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={cta} target="_blank" rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-crimson px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-crimson-dark sm:inline-flex">
            Consultar horarios
          </a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="grid h-10 w-10 place-items-center rounded-lg text-navy-950 hover:bg-slate-100 lg:hidden">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="menu-movil" className="border-t border-slate-200 bg-white px-4 pb-5 pt-2 lg:hidden">
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 font-medium text-slate-800 hover:bg-slate-50">{l.label}</a>
              </li>
            ))}
          </ul>
          <a href={cta} target="_blank" rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-crimson px-5 py-3 font-semibold text-white">
            <WhatsAppIcon size={18} /> Consultar horarios
          </a>
        </div>
      )}
    </header>
  )
}
