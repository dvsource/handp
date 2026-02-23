import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.1])
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const textY = useTransform(scrollYProgress, [0, 0.5], ['0%', '20%'])

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden"
    >
      <motion.div
        style={{ y: backgroundY, scale: backgroundScale }}
        className="absolute inset-0 z-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/30 via-transparent to-ivory" />
        <div className="absolute inset-0 bg-charcoal/10" />
      </motion.div>

      <motion.div
        style={{ opacity: textOpacity, y: textY }}
        className="relative z-10 text-center section-padding max-w-5xl mx-auto"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="font-sans text-sm md:text-base tracking-[0.3em] uppercase text-charcoal-light mb-6"
        >
          We're getting married
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="font-serif text-display-xl text-charcoal mb-8"
        >
          Emma <span className="text-muted-gold">&</span> Daniel
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="space-y-3"
        >
          <p className="font-serif text-subheading text-charcoal">
            June 14, 2026 at 4:00 PM
          </p>
          <p className="font-sans text-body-lg text-charcoal-light">
            Rosewood Garden Estate
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16"
        >
          <button
            onClick={() => {
              document.querySelector('#story')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="group inline-flex flex-col items-center gap-3 text-charcoal-light
                     hover:text-charcoal transition-colors duration-300"
          >
            <span className="font-sans text-xs tracking-[0.2em] uppercase">
              Scroll to explore
            </span>
            <motion.svg
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              width="20"
              height="32"
              viewBox="0 0 20 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="1" y="1" width="18" height="30" rx="9" />
              <motion.circle
                cx="10"
                cy="10"
                r="3"
                fill="currentColor"
                animate={{ cy: [10, 18, 10] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.svg>
          </button>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ivory to-transparent z-10" />
    </section>
  )
}
