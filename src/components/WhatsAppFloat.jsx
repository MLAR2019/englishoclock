import { WhatsAppIcon } from './Brand'
import { whatsappLink } from '../config/siteConfig'

export default function WhatsAppFloat() {
  return (
    <a href={whatsappLink('Hola! Quiero más información sobre las clases de inglés.')} target="_blank" rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#128C4A] text-white shadow-lg transition hover:scale-105 hover:bg-[#0F7A40]">
      <WhatsAppIcon size={28} />
    </a>
  )
}
