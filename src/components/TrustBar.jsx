import { motion } from 'framer-motion'
import { FaMedal, FaTools, FaHandshake, FaStar } from 'react-icons/fa'

const pillars = [
  { icon: FaMedal, label: 'Calidad Premium', desc: 'Maderas nobles y herrajes de primera' },
  { icon: FaTools, label: 'Hecho a Medida', desc: 'Cada proyecto es único y personalizado' },
  { icon: FaHandshake, label: 'Trato Directo', desc: 'Comunicación directa con el artesano' },
  { icon: FaStar, label: 'Entrega Garantizada', desc: 'Cumplimos plazos y expectativas' },
]

export default function TrustBar() {
  return (
    <section className="relative bg-[#1A1208] border-y border-[#6B5A2A]/40 py-10 px-6 overflow-hidden">
      {/* Gold line top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent" />

      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {pillars.map((p, i) => (
          <motion.div
            key={p.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex flex-col items-center text-center gap-3"
          >
            <div className="w-12 h-12 rounded-full border border-[#C9A84C]/40 flex items-center justify-center bg-[#C9A84C]/10">
              <p.icon className="text-[#C9A84C] text-xl" />
            </div>
            <div>
              <div
                className="text-[#F5EDD6] font-semibold text-sm tracking-wider uppercase mb-1"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                {p.label}
              </div>
              <div className="text-[#B0A090] text-xs leading-relaxed">{p.desc}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent" />
    </section>
  )
}
