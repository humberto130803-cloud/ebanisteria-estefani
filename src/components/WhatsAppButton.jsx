import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { site } from '../siteConfig'

export default function WhatsAppButton() {
  return (
    <motion.a
      href={site.whatsappCTA}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, duration: 0.4, type: 'spring' }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full shadow-xl shadow-[#25D366]/30 transition-colors duration-300"
    >
      {/* Pulse ring */}
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ repeat: Infinity, duration: 2.5 }}
        className="absolute inset-0 rounded-full bg-[#25D366]"
      />
      <FaWhatsapp className="text-2xl relative z-10" />
    </motion.a>
  )
}
