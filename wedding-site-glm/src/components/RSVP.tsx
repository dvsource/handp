import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const RSVP = () => {
  const [formData, setFormData] = useState({
    name: '',
    attending: 'yes',
    guestCount: 1,
    dietaryNotes: '',
    message: ''
  })

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would submit to a backend
    console.log('RSVP submitted:', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <section id="rsvp" className="min-h-screen py-20 bg-warm-gray">
      <div className="section-padding max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <h2 className="cinematic-text text-charcoal mb-6">RSVP</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Please let us know if you can join us on our special day
          </p>
          <p className="text-muted-gold font-serif text-xl mt-4">
            14 June 2026 • Rosewood Garden Estate
          </p>
        </motion.div>

        <motion.div
          className="luxury-card"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-3">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 text-lg rounded-xl border border-champagne/30 focus:border-muted-gold focus:outline-none transition-colors bg-white/80"
                placeholder="Your full name"
              />
            </div>

            {/* Attending */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Will you be attending? *
              </label>
              <div className="flex space-x-6">
                {['yes', 'no'].map((option) => (
                  <motion.label
                    key={option}
                    className="flex items-center space-x-3 cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                  >
                    <input
                      type="radio"
                      name="attending"
                      value={option}
                      checked={formData.attending === option}
                      onChange={handleChange}
                      className="w-5 h-5 text-muted-gold border-champagne/30 focus:ring-muted-gold"
                    />
                    <span className="text-lg capitalize">{option}</span>
                  </motion.label>
                ))}
              </div>
            </div>

            {/* Guest Count (only show if attending) */}
            {formData.attending === 'yes' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <label htmlFor="guestCount" className="block text-sm font-medium text-gray-700 mb-3">
                  Number of Guests *
                </label>
                <select
                  id="guestCount"
                  name="guestCount"
                  value={formData.guestCount}
                  onChange={handleChange}
                  className="w-full px-6 py-4 text-lg rounded-xl border border-champagne/30 focus:border-muted-gold focus:outline-none transition-colors bg-white/80"
                >
                  {[1, 2, 3, 4, 5, 6].map((count) => (
                    <option key={count} value={count}>{count} {count === 1 ? 'guest' : 'guests'}</option>
                  ))}
                </select>
              </motion.div>
            )}

            {/* Dietary Notes */}
            <div>
              <label htmlFor="dietaryNotes" className="block text-sm font-medium text-gray-700 mb-3">
                Dietary Restrictions
              </label>
              <textarea
                id="dietaryNotes"
                name="dietaryNotes"
                value={formData.dietaryNotes}
                onChange={handleChange}
                rows={3}
                className="w-full px-6 py-4 text-lg rounded-xl border border-champagne/30 focus:border-muted-gold focus:outline-none transition-colors bg-white/80 resize-none"
                placeholder="Please let us know about any dietary restrictions or allergies"
              />
            </div>

            {/* Personal Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-3">
                Message for the Couple
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-6 py-4 text-lg rounded-xl border border-champagne/30 focus:border-muted-gold focus:outline-none transition-colors bg-white/80 resize-none"
                placeholder="Share your well wishes or a special message..."
              />
            </div>

            {/* Submit Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.button
                type="submit"
                className="w-full bg-muted-gold text-white py-5 text-lg rounded-xl font-medium hover:bg-opacity-90 transition-colors shadow-lg"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Send RSVP
              </motion.button>
            </motion.div>
          </form>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          className="mt-12 text-center text-gray-600"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <p className="text-sm">Kindly RSVP by 1st May 2026</p>
          <p className="text-xs mt-2">For any questions, please contact us at hello@emmaanddaniel.wedding</p>
        </motion.div>
      </div>
    </section>
  )
}

export default RSVP