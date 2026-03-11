import { motion } from 'framer-motion'
import {
  FaCouch, FaUtensils, FaTshirt, FaDoorOpen, FaHammer,
  FaHome, FaBuilding, FaMagic, FaPaintBrush, FaDraftingCompass
} from 'react-icons/fa'
import { site } from '../siteConfig'

const iconMap = {
  FaCouch, FaUtensils, FaTshirt, FaDoorOpen, FaHammer,
  FaHome, FaBuilding, FaMagic, FaPaintBrush, FaDraftingCompass
}

const BG = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80'

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-24 px-6 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${BG})` }}
      />
      <div className="absolute inset-0 bg-[#0D0C0A]/90" />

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
              Lo Que Hacemos
            </span>
            <div className="h-px flex-1 max-w-24 bg-[#6B5A2A]" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#F5EDD6] mb-4"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Nuestros <span className="text-[#C9A84C]">Servicios</span>
          </h2>
          <p className="text-[#B0A090] max-w-xl mx-auto">
            Desde un mueble hasta una cocina completa — llevamos cada proyecto con la
            misma dedicación artesanal.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {site.services.map((s, i) => {
            const Icon = iconMap[s.icon] || FaHammer
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="group bg-[#1A1208]/80 border border-[#6B5A2A]/40 hover:border-[#C9A84C]/60 p-6 transition-all duration-300 hover:bg-[#1A1208]"
              >
                <div className="w-12 h-12 border border-[#C9A84C]/40 bg-[#C9A84C]/10 group-hover:bg-[#C9A84C]/20 flex items-center justify-center mb-4 transition-colors duration-300">
                  <Icon className="text-[#C9A84C] text-xl" />
                </div>
                <h3
                  className="text-[#F5EDD6] font-semibold text-sm tracking-wider uppercase mb-2"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  {s.title}
                </h3>
                <p className="text-[#B0A090] text-sm leading-relaxed">{s.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* CTA below services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-14"
        >
          <a
            href={site.whatsappCTA}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0D0C0A] px-10 py-4 tracking-widest uppercase text-sm font-bold transition-all duration-300"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Consultar por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
