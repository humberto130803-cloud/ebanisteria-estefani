import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronDown } from 'react-icons/fa'
import { site } from '../siteConfig'

function FAQItem({ q, a, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="border border-[#6B5A2A]/40 hover:border-[#C9A84C]/40 transition-colors duration-300"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left group"
      >
        <span
          className="text-[#F5EDD6] font-medium text-sm tracking-wide pr-4 group-hover:text-[#C9A84C] transition-colors"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 text-[#C9A84C]"
        >
          <FaChevronDown />
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 border-t border-[#6B5A2A]/30">
              <p className="text-[#B0A090] text-sm leading-relaxed pt-4">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section className="py-24 px-6 bg-[#0D0C0A]">
      <div className="max-w-4xl mx-auto">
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
              Preguntas Frecuentes
            </span>
            <div className="h-px flex-1 max-w-24 bg-[#6B5A2A]" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#F5EDD6]"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Resolvemos tus <span className="text-[#C9A84C]">Dudas</span>
          </h2>
        </motion.div>

        <div className="flex flex-col gap-3">
          {site.faq.map((item, i) => (
            <FAQItem key={item.q} q={item.q} a={item.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
