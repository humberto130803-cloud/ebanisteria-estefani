import { motion } from 'framer-motion'
import { FaWhatsapp, FaChevronDown } from 'react-icons/fa'
import { site } from '../siteConfig'

const BG = 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=1920&q=80'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex items-center justify-center overflow-hidden isolate"
      style={{ minHeight: '100dvh', WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${BG})` }}
      />
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D0C0A]/80 via-[#0D0C0A]/50 to-[#0D0C0A]/95" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D0C0A]/60 via-transparent to-[#0D0C0A]/40" />

      {/* Gold top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20">
        {/* Overline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-4 mb-6"
        >
          <div className="h-px w-12 bg-[#C9A84C]" />
          <span
            className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-medium"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Panamá · Artesanía en Madera
          </span>
          <div className="h-px w-12 bg-[#C9A84C]" />
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-none mb-4 text-[#F5EDD6]"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          Arte en{' '}
          <span className="text-[#C9A84C]">Madera</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#B0A090] mb-8 tracking-wide"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          Hecho a Medida
        </motion.h2>

        {/* Separator */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-32 h-px bg-[#C9A84C] mx-auto mb-8"
        />

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-[#B0A090] text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light"
        >
          Muebles, cocinas, closets y obras en madera fina con precisión artesanal.
          Transformamos tu espacio con elegancia y calidad que dura generaciones.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={site.whatsappCTA}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#C9A84C] hover:bg-[#E8C96A] text-[#0D0C0A] font-bold px-8 py-4 tracking-widest uppercase text-sm transition-all duration-300 hover:scale-105 shadow-lg shadow-[#C9A84C]/20"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            <FaWhatsapp className="text-xl" />
            Cotización Gratuita
          </a>
          <a
            href="#servicios"
            className="flex items-center gap-2 border border-[#C9A84C]/60 hover:border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C]/10 px-8 py-4 tracking-widest uppercase text-sm transition-all duration-300 font-medium"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Ver Servicios
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-[#C9A84C]/60 text-2xl"
        >
          <FaChevronDown />
        </motion.div>
      </motion.div>
    </section>
  )
}
