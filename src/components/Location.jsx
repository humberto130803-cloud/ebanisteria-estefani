import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaClock } from 'react-icons/fa'
import { site } from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="py-24 px-6 bg-[#1A1208]">
      <div className="max-w-7xl mx-auto">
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
              Encuéntranos
            </span>
            <div className="h-px flex-1 max-w-24 bg-[#6B5A2A]" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#F5EDD6]"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Ubicación y <span className="text-[#C9A84C]">Contacto</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            {/* Address */}
            <div className="flex items-start gap-5">
              <div className="shrink-0 w-12 h-12 border border-[#C9A84C]/40 bg-[#C9A84C]/10 flex items-center justify-center mt-1">
                <FaMapMarkerAlt className="text-[#C9A84C] text-xl" />
              </div>
              <div>
                <div
                  className="text-[#F5EDD6] font-semibold text-sm tracking-wider uppercase mb-2"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  Dirección
                </div>
                <p className="text-[#B0A090] leading-relaxed">
                  {site.address}
                </p>
                <p className="text-[#B0A090] text-sm mt-1">
                  Referencia: Altos del Hipódromo, zona residencial de Panamá
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-5">
              <div className="shrink-0 w-12 h-12 border border-[#C9A84C]/40 bg-[#C9A84C]/10 flex items-center justify-center">
                <FaPhone className="text-[#C9A84C] text-xl" />
              </div>
              <div>
                <div
                  className="text-[#F5EDD6] font-semibold text-sm tracking-wider uppercase mb-2"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  Teléfono
                </div>
                <a
                  href={`tel:${site.phone}`}
                  className="text-[#B0A090] hover:text-[#C9A84C] transition-colors text-lg"
                >
                  {site.phone}
                </a>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="flex items-start gap-5">
              <div className="shrink-0 w-12 h-12 border border-[#C9A84C]/40 bg-[#C9A84C]/10 flex items-center justify-center">
                <FaWhatsapp className="text-[#C9A84C] text-xl" />
              </div>
              <div>
                <div
                  className="text-[#F5EDD6] font-semibold text-sm tracking-wider uppercase mb-2"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  WhatsApp
                </div>
                <a
                  href={site.whatsappCTA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#B0A090] hover:text-[#C9A84C] transition-colors"
                >
                  Enviar mensaje ahora →
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-5">
              <div className="shrink-0 w-12 h-12 border border-[#C9A84C]/40 bg-[#C9A84C]/10 flex items-center justify-center">
                <FaClock className="text-[#C9A84C] text-xl" />
              </div>
              <div>
                <div
                  className="text-[#F5EDD6] font-semibold text-sm tracking-wider uppercase mb-3"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  Horario
                </div>
                <div className="flex flex-col gap-2">
                  {site.hours.map((h) => (
                    <div key={h.day} className="flex justify-between gap-8 text-sm">
                      <span className="text-[#B0A090]">{h.day}</span>
                      <span className="text-[#F5EDD6]">{h.time}</span>
                    </div>
                  ))}
                </div>
                <p className="text-[#6B5A2A] text-xs mt-3 italic">
                  * Horario sujeto a confirmación. Contáctanos para coordinar visitas.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -top-3 -left-3 w-full h-full border border-[#C9A84C]/20 pointer-events-none z-0" />
            <div className="relative z-10 border border-[#6B5A2A]/40 overflow-hidden">
              <iframe
                title="Mapa de Ebanistería Estefani"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5281505064704!2d-79.50641372394946!3d8.994999591003254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8b1c3d45d73%3A0x5f1f7ce39c7f2f6a!2sAltos+del+Hip%C3%B3dromo%2C+Panam%C3%A1!5e0!3m2!1ses!2spa!4v1710000000000!5m2!1ses!2spa"
                width="100%"
                height="420"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
