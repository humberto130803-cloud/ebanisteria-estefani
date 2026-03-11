import { motion } from 'framer-motion'
import { FaLeaf, FaAward, FaClock } from 'react-icons/fa'

const PHOTO = 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=900&q=80'

const values = [
  { icon: FaLeaf, title: 'Materiales Naturales', text: 'Seleccionamos las mejores maderas nacionales e importadas para cada proyecto.' },
  { icon: FaAward, title: 'Artesanía de Precisión', text: 'Cada detalle es trabajado a mano con técnicas tradicionales y herramientas modernas.' },
  { icon: FaClock, title: 'Compromiso y Puntualidad', text: 'Entregamos en los plazos acordados, sin sorpresas ni demoras.' },
]

export default function About() {
  return (
    <section id="nosotros" className="py-24 px-6 bg-[#0D0C0A]">
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-16 justify-center"
        >
          <div className="h-px flex-1 max-w-24 bg-[#6B5A2A]" />
          <span
            className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Quiénes Somos
          </span>
          <div className="h-px flex-1 max-w-24 bg-[#6B5A2A]" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Gold border accent */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-[#C9A84C]/30 z-0" />
            <div className="relative z-10 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
              <img
                src={PHOTO}
                alt="Taller de ebanistería Estefani"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0A]/60 via-transparent to-transparent" />
            </div>
            {/* Gold accent box */}
            <div className="absolute -bottom-6 -right-6 bg-[#1A1208] border border-[#C9A84C]/40 px-6 py-4 z-20">
              <div
                className="text-[#C9A84C] text-3xl font-bold"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                100%
              </div>
              <div className="text-[#B0A090] text-xs tracking-wider uppercase mt-1">
                Hecho a Mano
              </div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2
              className="text-4xl md:text-5xl font-bold text-[#F5EDD6] leading-tight mb-6"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Pasión por la{' '}
              <span className="text-[#C9A84C]">Madera</span>,<br />
              Orgullo por el Oficio
            </h2>

            <div className="w-16 h-px bg-[#C9A84C] mb-6" />

            <p className="text-[#B0A090] leading-relaxed mb-6 text-lg">
              En <strong className="text-[#F5EDD6]">Ebanistería y Carpintería Estefani</strong>, cada
              proyecto es una obra artesanal. Operamos desde <strong className="text-[#F5EDD6]">Altos del
              Hipódromo, Panamá</strong>, llevando muebles y soluciones en madera fina directamente a
              tu hogar o negocio.
            </p>

            <p className="text-[#B0A090] leading-relaxed mb-10">
              Creemos que los muebles no son solo funcionales — son parte de tu historia.
              Por eso trabajamos contigo desde el diseño hasta la instalación, cuidando cada
              detalle con dedicación y precisión artesanal.
            </p>

            {/* Values */}
            <div className="flex flex-col gap-5">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="flex items-start gap-4"
                >
                  <div className="shrink-0 w-10 h-10 border border-[#C9A84C]/40 bg-[#C9A84C]/10 flex items-center justify-center mt-0.5">
                    <v.icon className="text-[#C9A84C]" />
                  </div>
                  <div>
                    <div
                      className="text-[#F5EDD6] font-semibold text-sm tracking-wider uppercase mb-1"
                      style={{ fontFamily: 'Cinzel, serif' }}
                    >
                      {v.title}
                    </div>
                    <div className="text-[#B0A090] text-sm leading-relaxed">{v.text}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
