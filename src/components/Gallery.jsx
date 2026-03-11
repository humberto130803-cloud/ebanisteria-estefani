import { motion } from 'framer-motion'

const photos = [
  {
    src: '/logo.jpg',
    alt: 'Trabajo de carpintería Estefani',
    caption: 'Nuestros trabajos'
  },
  {
    src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
    alt: 'Sala de estar con muebles a medida',
    caption: 'Sala a medida'
  },
  {
    src: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
    alt: 'Sofá y muebles de madera fina',
    caption: 'Mueblería fina'
  },
  {
    src: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80',
    alt: 'Cocina en madera de alta gama',
    caption: 'Cocinas de madera'
  },
  {
    src: 'https://images.unsplash.com/photo-1538688423619-a81d3f23454b?w=800&q=80',
    alt: 'Closet y vestidor personalizado',
    caption: 'Closets a medida'
  },
  {
    src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    alt: 'Comedor con mesa de madera',
    caption: 'Comedor artesanal'
  },
  {
    src: 'https://images.unsplash.com/photo-1588854337115-1c67d9247e4d?w=800&q=80',
    alt: 'Mesa de madera noble',
    caption: 'Madera noble'
  },
  {
    src: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
    alt: 'Dormitorio con muebles personalizados',
    caption: 'Dormitorios'
  },
  {
    src: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
    alt: 'Diseño de interiores en madera',
    caption: 'Diseño interior'
  },
]

export default function Gallery() {
  return (
    <section id="galeria" className="py-24 px-6 bg-[#130F07]">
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
              Nuestro Trabajo
            </span>
            <div className="h-px flex-1 max-w-24 bg-[#6B5A2A]" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#F5EDD6] mb-4"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Galería de <span className="text-[#C9A84C]">Proyectos</span>
          </h2>
          <p className="text-[#B0A090] max-w-xl mx-auto">
            Cada pieza cuenta una historia de dedicación y maestría artesanal.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="relative group break-inside-avoid overflow-hidden isolate"
              style={{ WebkitTransform: 'translateZ(0)' }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ display: 'block' }}
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0A]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <span
                  className="text-[#C9A84C] text-xs tracking-widest uppercase px-4 pb-4 font-medium"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  {photo.caption}
                </span>
              </div>
              {/* Gold border on hover */}
              <div className="absolute inset-0 border border-[#C9A84C]/0 group-hover:border-[#C9A84C]/40 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
