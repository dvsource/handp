import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollAnimation, fadeUpVariants, staggerContainer } from '../hooks/useScrollAnimation'
import type { LightboxImage } from '../App'

const galleryFilters = ['All', 'Engagement', 'Date Nights', 'Adventures', 'With Family']

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800', alt: 'Gallery photo 1', category: 'Engagement', span: 'col-span-2 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?q=80&w=600', alt: 'Gallery photo 2', category: 'Date Nights', span: '' },
  { src: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?q=80&w=600', alt: 'Gallery photo 3', category: 'Adventures', span: '' },
  { src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=600', alt: 'Gallery photo 4', category: 'Date Nights', span: '' },
  { src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=800', alt: 'Gallery photo 5', category: 'With Family', span: 'col-span-2' },
  { src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=600', alt: 'Gallery photo 6', category: 'Engagement', span: '' },
  { src: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=800', alt: 'Gallery photo 7', category: 'Adventures', span: 'col-span-2 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?q=80&w=600', alt: 'Gallery photo 8', category: 'Engagement', span: '' },
  { src: 'https://images.unsplash.com/photo-1529636798458-92182e662485?q=80&w=600', alt: 'Gallery photo 9', category: 'Date Nights', span: '' },
  { src: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?q=80&w=600', alt: 'Gallery photo 10', category: 'With Family', span: '' },
  { src: 'https://images.unsplash.com/photo-1621221567660-1e540aa66449?q=80&w=600', alt: 'Gallery photo 11', category: 'Adventures', span: '' },
  { src: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=800', alt: 'Gallery photo 12', category: 'With Family', span: 'col-span-2' },
]

interface Props {
  onImageClick: (images: LightboxImage[], index: number) => void
}

export default function MemoriesGallery({ onImageClick }: Props) {
  const { ref: headerRef, controls: headerControls } = useScrollAnimation()
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredImages = activeFilter === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeFilter)

  const handleImageClick = (index: number) => {
    onImageClick(
      filteredImages.map(img => ({ src: img.src, alt: img.alt })),
      index
    )
  }

  return (
    <section id="memories" className="section-spacing section-padding bg-ivory">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={headerRef}
          initial="hidden"
          animate={headerControls}
          variants={fadeUpVariants}
          className="text-center mb-12 md:mb-16"
        >
          <p className="font-sans text-sm tracking-[0.3em] uppercase text-muted-gold mb-4">
            Captured Moments
          </p>
          <h2 className="font-serif text-display text-charcoal mb-8">
            Our Memories
          </h2>

          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {galleryFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2.5 rounded-full text-sm font-sans tracking-wide
                         transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-charcoal text-ivory'
                    : 'bg-soft-beige text-charcoal-light hover:bg-champagne'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[250px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.button
                key={image.src}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                onClick={() => handleImageClick(index)}
                className={`relative rounded-2xl md:rounded-3xl overflow-hidden group cursor-pointer ${image.span}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover
                           transition-transform duration-700 ease-luxury
                           group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20
                              transition-colors duration-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0
                              group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-12 h-12 rounded-full bg-ivory/90 backdrop-blur-sm
                                flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <circle cx="10" cy="10" r="7" />
                      <line x1="10" y1="7" x2="10" y2="13" />
                      <line x1="7" y1="10" x2="13" y2="10" />
                    </svg>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
