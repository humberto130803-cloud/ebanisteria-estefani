import { FaWhatsapp, FaPhone, FaMapMarkerAlt, FaHeart } from 'react-icons/fa'
import { site } from '../siteConfig'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Footer() {
  return (
    <footer className="bg-[#080705] border-t border-[#6B5A2A]/40">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <img
              src="/logo.jpg"
              alt="Estefani"
              className="h-12 w-12 object-cover rounded-full border border-[#C9A84C]/60"
            />
            <div>
              <div
                className="text-[#C9A84C] font-bold text-base tracking-widest uppercase"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                Estefani
              </div>
              <div className="text-[#B0A090] text-xs tracking-wider">
                Ebanistería & Carpintería
              </div>
            </div>
          </div>
          <p className="text-[#B0A090] text-sm leading-relaxed mb-5">
            Artesanía en madera fina para hogares y negocios en Panamá.
            Calidad, precisión y dedicación en cada proyecto.
          </p>
          <div className="flex gap-3">
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 border border-[#C9A84C]/40 hover:bg-[#C9A84C]/20 flex items-center justify-center text-[#C9A84C] transition-colors duration-300"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>
            <a
              href={`tel:${site.phone}`}
              className="w-9 h-9 border border-[#C9A84C]/40 hover:bg-[#C9A84C]/20 flex items-center justify-center text-[#C9A84C] transition-colors duration-300"
              aria-label="Teléfono"
            >
              <FaPhone className="text-sm" />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h4
            className="text-[#F5EDD6] font-semibold text-xs tracking-[0.25em] uppercase mb-6 pb-2 border-b border-[#6B5A2A]/40"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Navegación
          </h4>
          <ul className="flex flex-col gap-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-[#B0A090] hover:text-[#C9A84C] transition-colors text-sm"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4
            className="text-[#F5EDD6] font-semibold text-xs tracking-[0.25em] uppercase mb-6 pb-2 border-b border-[#6B5A2A]/40"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Contacto
          </h4>
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-[#C9A84C] text-sm mt-1 shrink-0" />
              <span className="text-[#B0A090] text-sm leading-relaxed">{site.address}</span>
            </div>
            <div className="flex items-center gap-3">
              <FaPhone className="text-[#C9A84C] text-sm shrink-0" />
              <a href={`tel:${site.phone}`} className="text-[#B0A090] hover:text-[#C9A84C] transition-colors text-sm">
                {site.phone}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <FaWhatsapp className="text-[#C9A84C] text-sm shrink-0" />
              <a
                href={site.whatsappCTA}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B0A090] hover:text-[#C9A84C] transition-colors text-sm"
              >
                Enviar mensaje →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#6B5A2A]/30">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6B5A2A]">
          <span>
            © {new Date().getFullYear()} {site.name}. Todos los derechos reservados.
          </span>
          <span className="flex items-center gap-1">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C9A84C]/70 hover:text-[#C9A84C] transition-colors ml-1"
            >
              Axiom Software & AI Solutions
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
