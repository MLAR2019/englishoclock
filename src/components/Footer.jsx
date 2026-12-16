import { Mail } from 'lucide-react'
import { Logo, InstagramIcon, Stripe } from './Brand'
import { navLinks } from './Navbar'
import { siteConfig, instagramHref } from '../config/siteConfig'

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <Stripe />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm">Clases de inglés 100% virtuales, con horarios a medida para personas y empresas.</p>
        </div>
        <nav aria-label="Pie de página">
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Navegación</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((l) => <li key={l.href}><a href={l.href} className="hover:text-white hover:underline">{l.label}</a></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Contacto</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li><a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 hover:text-white"><Mail size={16} aria-hidden="true" />{siteConfig.email}</a></li>
            <li><a href={instagramHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white"><InstagramIcon size={16} />{siteConfig.instagramUrl}</a></li>
            <li>{siteConfig.domain}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {siteConfig.brand}. Todos los derechos reservados.
      </div>
    </footer>
  )
}
