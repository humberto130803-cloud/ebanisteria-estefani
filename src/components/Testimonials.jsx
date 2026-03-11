import { motion } from 'framer-motion'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'
import { site } from '../siteConfig'

const BG = 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=1920&q=80'

export default function Testimonials() {
  return (
    <section
      id="testimonios"
      className="relative py-24 px-6 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${BG})` }}
      />
      <div className="absolute inset-0 bg-[#0D0C0A]/92" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center gap-4 justify-center mb-6">
            <div className="h-px flex-1 max-w-24 bg-[#6B5A2A]" />
            <span
              className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Opiniones
            </span>
            <div className="h-px flex-1 max-w-24 bg-[#6B5A2A]" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#F5EDD6] mb-4"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Lo que dicen nuestros <span className="text-[#C9A84C]">Clientes</span>
          </h2>
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {site.testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#1A1208]/90 border border-[#6B5A2A]/40 p-7 relative"
            >
              {/* Gold top accent */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent" />

              {/* Quote icon */}
              <FaQuoteLeft className="text-[#C9A84C]/30 text-3xl mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, s) => (
                  <FaStar key={s} className="text-[#C9A84C] text-sm" />
                ))}
              </div>

              {/* Text */}
              <p className="text-[#B0A090] leading-relaxed mb-6 italic text-sm">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/40 flex items-center justify-center">
                  <span
                    className="text-[#C9A84C] text-xs font-bold"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div
                    className="text-[#F5EDD6] text-sm font-semibold"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    {t.name}
                  </div>
                  <div className="text-[#B0A090] text-xs">{t.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note about placeholder reviews */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-[#6B5A2A] text-xs mt-8 italic"
        >
          * Testimonios de referencia. Contáctanos para compartir tu experiencia.
        </motion.p>
      </div>
    </section>
  )
}
