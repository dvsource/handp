import { motion } from 'framer-motion'
import { useScrollAnimation, fadeUpVariants, scaleInVariants } from '../hooks/useScrollAnimation'

export default function InvitationDownload() {
  const { ref: containerRef, controls: containerControls } = useScrollAnimation()

  return (
    <section className="section-spacing section-padding bg-soft-beige">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={containerRef}
          initial="hidden"
          animate={containerControls}
          variants={fadeUpVariants}
          className="text-center mb-12 md:mb-16"
        >
          <p className="font-sans text-sm tracking-[0.3em] uppercase text-muted-gold mb-4">
            Save the Date
          </p>
          <h2 className="font-serif text-display text-charcoal">
            Your Invitation
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={scaleInVariants}
          className="relative"
        >
          <div className="bg-ivory rounded-4xl p-8 md:p-12 lg:p-16 shadow-xl shadow-charcoal/5">
            <div className="max-w-2xl mx-auto">
              <div className="border border-charcoal/10 rounded-3xl p-8 md:p-12 text-center">
                <p className="font-sans text-xs tracking-[0.4em] uppercase text-muted-gold mb-8">
                  Together with their families
                </p>

                <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal mb-6">
                  Emma <span className="text-muted-gold">&</span> Daniel
                </h3>

                <div className="w-16 h-px bg-muted-gold/50 mx-auto mb-6" />

                <p className="font-sans text-sm tracking-[0.2em] uppercase text-charcoal-light mb-2">
                  Request the pleasure of your company
                </p>
                <p className="font-sans text-sm tracking-[0.2em] uppercase text-charcoal-light mb-8">
                  at their wedding celebration
                </p>

                <div className="space-y-2 mb-8">
                  <p className="font-serif text-2xl md:text-3xl text-charcoal">
                    Saturday, June 14, 2026
                  </p>
                  <p className="font-sans text-lg text-charcoal-light">
                    at four o'clock in the afternoon
                  </p>
                </div>

                <div className="space-y-1 mb-8">
                  <p className="font-serif text-xl text-charcoal">
                    Rosewood Garden Estate
                  </p>
                  <p className="font-sans text-charcoal-light">
                    123 Garden Lane, Meadowbrook, CA
                  </p>
                </div>

                <div className="w-24 h-px bg-gradient-to-r from-transparent via-muted-gold/50 to-transparent mx-auto mb-8" />

                <p className="font-sans text-sm text-charcoal-light italic">
                  Reception to follow
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="luxury-button"
                  onClick={() => {
                    // In production, this would download a PDF
                    alert('Invitation download would start here')
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" className="mr-3">
                    <path d="M9 2V12M9 12L5 8M9 12L13 8" />
                    <path d="M2 14V15C2 15.5523 2.44772 16 3 16H15C15.5523 16 16 15.5523 16 15V14" />
                  </svg>
                  Download Invitation
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center px-8 py-4
                           text-sm font-sans font-medium tracking-widest uppercase
                           text-charcoal-light
                           transition-colors duration-300 hover:text-charcoal"
                  onClick={() => {
                    // In production, this would add to calendar
                    alert('Calendar event would be added here')
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" className="mr-3">
                    <rect x="2" y="3" width="14" height="13" rx="2" />
                    <line x1="2" y1="7" x2="16" y2="7" />
                    <line x1="6" y1="1" x2="6" y2="5" />
                    <line x1="12" y1="1" x2="12" y2="5" />
                  </svg>
                  Add to Calendar
                </motion.button>
              </div>
            </div>
          </div>

          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-muted-gold/30 rounded-tl-4xl" />
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-muted-gold/30 rounded-br-4xl" />
        </motion.div>
      </div>
    </section>
  )
}
