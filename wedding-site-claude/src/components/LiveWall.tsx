import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollAnimation, fadeUpVariants, staggerContainer } from '../hooks/useScrollAnimation'

const sampleWishes = [
  { name: 'Sarah & James', message: 'Wishing you a lifetime of love, laughter, and endless adventures together!', time: '2 hours ago' },
  { name: 'Mom & Dad', message: 'Our hearts are overflowing with joy. We love you both so much.', time: '5 hours ago' },
  { name: 'The Wilson Family', message: 'May your marriage be filled with all the right ingredients: a heap of love, a dash of humor, and a touch of romance.', time: '1 day ago' },
]

export default function LiveWall() {
  const { ref: headerRef, controls: headerControls } = useScrollAnimation()
  const [activeTab, setActiveTab] = useState<'photos' | 'wishes'>('wishes')
  const [wishName, setWishName] = useState('')
  const [wishMessage, setWishMessage] = useState('')

  const handleWishSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this would send to a backend
    alert('Thank you for your beautiful wishes!')
    setWishName('')
    setWishMessage('')
  }

  return (
    <section className="section-spacing section-padding bg-warm-beige">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={headerRef}
          initial="hidden"
          animate={headerControls}
          variants={fadeUpVariants}
          className="text-center mb-12 md:mb-16"
        >
          <p className="font-sans text-sm tracking-[0.3em] uppercase text-muted-gold mb-4">
            Share the Love
          </p>
          <h2 className="font-serif text-display text-charcoal mb-6">
            Wedding Day Wall
          </h2>
          <p className="font-sans text-body-lg text-charcoal-light max-w-2xl mx-auto">
            Share your photos and wishes with us on our special day.
            We'd love to see the celebration through your eyes.
          </p>
        </motion.div>

        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab('photos')}
            className={`px-8 py-3 rounded-full text-sm font-sans tracking-wide
                     transition-all duration-300 ${
              activeTab === 'photos'
                ? 'bg-charcoal text-ivory'
                : 'bg-ivory text-charcoal-light hover:bg-soft-beige'
            }`}
          >
            Upload Photos
          </button>
          <button
            onClick={() => setActiveTab('wishes')}
            className={`px-8 py-3 rounded-full text-sm font-sans tracking-wide
                     transition-all duration-300 ${
              activeTab === 'wishes'
                ? 'bg-charcoal text-ivory'
                : 'bg-ivory text-charcoal-light hover:bg-soft-beige'
            }`}
          >
            Leave a Wish
          </button>
        </div>

        {activeTab === 'photos' ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-ivory rounded-3xl p-8 md:p-12">
              <div className="border-2 border-dashed border-charcoal/20 rounded-2xl p-12
                            flex flex-col items-center justify-center text-center
                            transition-colors duration-300 hover:border-muted-gold/50 cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-soft-beige flex items-center justify-center mb-6">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="5" width="22" height="18" rx="3" />
                    <circle cx="9" cy="11" r="2" />
                    <path d="M25 19L19 13L11 21" />
                    <path d="M11 21L15 17L25 23" />
                  </svg>
                </div>
                <p className="font-serif text-xl text-charcoal mb-2">
                  Drop your photos here
                </p>
                <p className="font-sans text-sm text-charcoal-light mb-6">
                  or click to browse
                </p>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  id="photo-upload"
                />
                <label
                  htmlFor="photo-upload"
                  className="luxury-button cursor-pointer"
                >
                  Select Photos
                </label>
              </div>
              <p className="text-center text-sm text-charcoal-light mt-6">
                Photos will be reviewed before appearing on the wall.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
              <div className="bg-ivory rounded-3xl p-8 md:p-10">
                <h3 className="font-serif text-2xl text-charcoal mb-6">
                  Send Your Wishes
                </h3>
                <form onSubmit={handleWishSubmit} className="space-y-5">
                  <input
                    type="text"
                    placeholder="Your name"
                    value={wishName}
                    onChange={(e) => setWishName(e.target.value)}
                    className="luxury-input"
                    required
                  />
                  <textarea
                    placeholder="Write your message for Emma & Daniel..."
                    value={wishMessage}
                    onChange={(e) => setWishMessage(e.target.value)}
                    rows={5}
                    className="luxury-input resize-none"
                    required
                  />
                  <button type="submit" className="luxury-button w-full">
                    Send Wishes
                  </button>
                </form>
              </div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-4"
              >
                {sampleWishes.map((wish, index) => (
                  <motion.div
                    key={index}
                    variants={fadeUpVariants}
                    className="bg-ivory rounded-2xl p-6 md:p-8"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-champagne flex items-center justify-center
                                    font-serif text-lg text-charcoal flex-shrink-0">
                        {wish.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-3 mb-2">
                          <h4 className="font-serif text-lg text-charcoal">
                            {wish.name}
                          </h4>
                          <span className="text-xs text-warm-gray">
                            {wish.time}
                          </span>
                        </div>
                        <p className="font-sans text-charcoal-light leading-relaxed">
                          {wish.message}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
