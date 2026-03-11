import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes, FaWhatsapp } from 'react-icons/fa'
import { site } from '../siteConfig'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0D0C0A]/95 backdrop-blur-md border-b border-[#6B5A2A]/40 shadow-lg shadow-black/50'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <img
            src="/logo.jpg"
            alt="Ebanistería Estefani"
            className="h-10 w-10 object-cover rounded-full border border-[#C9A84C]/60"
          />
          <div className="hidden sm:block">
            <div
              className="text-[#C9A84C] font-bold text-sm leading-tight tracking-widest uppercase"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Estefani
            </div>
            <div className="text-[#B0A090] text-xs tracking-wider">
              Ebanistería & Carpintería
            </div>
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[#B0A090] hover:text-[#C9A84C] transition-colors duration-300 text-sm tracking-wider uppercase font-medium"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA button desktop */}
        <a
          href={site.whatsappCTA}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 bg-[#C9A84C] hover:bg-[#E8C96A] text-[#0D0C0A] font-bold text-sm px-5 py-2.5 rounded-none tracking-widest uppercase transition-colors duration-300"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          <FaWhatsapp className="text-base" />
          Cotizar
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-[#C9A84C] text-2xl p-2"
          aria-label="Menú"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0D0C0A] border-t border-[#6B5A2A]/40"
          >
            <ul className="flex flex-col px-6 py-4 gap-4">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block text-[#B0A090] hover:text-[#C9A84C] transition-colors text-sm tracking-widest uppercase py-2"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.whatsappCTA}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 bg-[#C9A84C] text-[#0D0C0A] font-bold px-5 py-3 tracking-widest uppercase text-sm mt-2"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  <FaWhatsapp />
                  Solicitar Cotización
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
