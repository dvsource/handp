import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollAnimation, fadeUpVariants } from '../hooks/useScrollAnimation'
import type { LightboxImage } from '../App'

const cinemaImages = [
  {
    src: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?q=80&w=1600&auto=format&fit=crop',
    alt: 'Pre-wedding shoot in garden',
    aspect: 'landscape',
  },
  {
    src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1200&auto=format&fit=crop',
    alt: 'Couple walking together',
    aspect: 'portrait',
  },
  {
    src: 'https://images.unsplash.com/photo-1529636798458-92182e662485?q=80&w=1600&auto=format&fit=crop',
    alt: 'Romantic sunset moment',
    aspect: 'landscape',
  },
  {
    src: 'https://images.unsplash.com/photo-1621221567660-1e540aa66449?q=80&w=1200&auto=format&fit=crop',
    alt: 'Intimate portrait',
    aspect: 'portrait',
  },
  {
    src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1600&auto=format&fit=crop',
    alt: 'Dancing together',
    aspect: 'landscape',
  },
]

interface Props {
  onImageClick: (images: LightboxImage[], index: number) => void
}

export default function PreWeddingCinema({ onImageClick }: Props) {
  const { ref: headerRef, controls: headerControls } = useScrollAnimation()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % cinemaImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
  }

  const handleImageClick = () => {
    onImageClick(
      cinemaImages.map((img) => ({ src: img.src, alt: img.alt })),
      currentSlide
    )
  }

  return (
    <section id="gallery" className="section-spacing bg-soft-beige overflow-hidden">
      <div className="section-padding max-w-7xl mx-auto">
        <motion.div
          ref={headerRef}
          initial="hidden"
          animate={headerControls}
          variants={fadeUpVariants}
          className="text-center mb-16 md:mb-24"
        >
          <p className="font-sans text-sm tracking-[0.3em] uppercase text-muted-gold mb-4">
            Pre-Wedding
          </p>
          <h2 className="font-serif text-display text-charcoal">
            Cinematic Moments
          </h2>
        </motion.div>
      </div>

      <div ref={containerRef} className="relative">
        <div className="relative aspect-[16/9] md:aspect-[21/9] max-w-[1800px] mx-auto overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="absolute inset-0 cursor-pointer"
              onClick={handleImageClick}
            >
              <img
                src={cinemaImages[currentSlide].src}
                alt={cinemaImages[currentSlide].alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent" />
            </motion.div>
          </AnimatePresence>

          <button
            onClick={() => goToSlide((currentSlide - 1 + cinemaImages.length) % cinemaImages.length)}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10
                     w-12 h-12 md:w-14 md:h-14 rounded-full bg-ivory/80 backdrop-blur-sm
                     flex items-center justify-center
                     transition-all duration-300 hover:bg-ivory hover:scale-105"
            aria-label="Previous slide"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 4L6 10L12 16" />
            </svg>
          </button>

          <button
            onClick={() => goToSlide((currentSlide + 1) % cinemaImages.length)}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10
                     w-12 h-12 md:w-14 md:h-14 rounded-full bg-ivory/80 backdrop-blur-sm
                     flex items-center justify-center
                     transition-all duration-300 hover:bg-ivory hover:scale-105"
            aria-label="Next slide"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M8 4L14 10L8 16" />
            </svg>
          </button>

          <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-10 flex gap-3">
            {cinemaImages.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-500 ${
                  index === currentSlide
                    ? 'bg-ivory w-8'
                    : 'bg-ivory/50 hover:bg-ivory/80'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="section-padding mt-12 md:mt-16">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {cinemaImages.slice(0, 4).map((image, index) => (
              <motion.button
                key={index}
                onClick={() => {
                  goToSlide(index)
                  containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                }}
                whileHover={{ scale: 1.02 }}
                className={`relative aspect-square rounded-2xl overflow-hidden ${
                  index === currentSlide ? 'ring-2 ring-muted-gold ring-offset-4 ring-offset-soft-beige' : ''
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-all duration-500"
                />
                <div className={`absolute inset-0 transition-opacity duration-300 ${
                  index === currentSlide ? 'bg-transparent' : 'bg-charcoal/20'
                }`} />
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
