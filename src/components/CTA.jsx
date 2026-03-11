import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { site } from '../siteConfig'

const BG = 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=1920&q=80'

export default function CTA() {
  return (
    <section
      className="relative py-28 px-6 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${BG})` }}
      />
      <div className="absolute inset-0 bg-[#0D0C0A]/88" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A1208]/60 via-transparent to-[#1A1208]/60" />

      {/* Decorative gold lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Overline */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-[#C9A84C]" />
            <span
              className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Empieza tu Proyecto
            </span>
            <div className="h-px w-16 bg-[#C9A84C]" />
          </div>

          <h2
            className="text-4xl md:text-6xl font-bold text-[#F5EDD6] leading-tight mb-6"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            ¿Tienes un proyecto en{' '}
            <span className="text-[#C9A84C]">mente</span>?
          </h2>

          <p className="text-[#B0A090] text-lg mb-10 leading-relaxed">
            Escríbenos por WhatsApp y te damos una cotización gratuita y sin compromiso.
            Trabajamos en toda Panamá.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={site.whatsappCTA}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#C9A84C] hover:bg-[#E8C96A] text-[#0D0C0A] font-bold px-10 py-5 tracking-widest uppercase text-sm transition-all duration-300 hover:scale-105 shadow-xl shadow-[#C9A84C]/20"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              <FaWhatsapp className="text-2xl" />
              Cotización Gratuita
            </a>
            <a
              href={`tel:${site.phone}`}
              className="flex items-center gap-2 border border-[#C9A84C]/50 hover:border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C]/10 px-10 py-5 tracking-widest uppercase text-sm transition-all duration-300 font-medium"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Llamar Ahora
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
