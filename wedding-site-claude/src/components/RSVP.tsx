import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollAnimation, fadeUpVariants } from '../hooks/useScrollAnimation'

export default function RSVP() {
  const { ref: headerRef, controls: headerControls } = useScrollAnimation()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    attending: '',
    guestCount: '1',
    dietary: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this would send to a backend
    setSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  if (submitted) {
    return (
      <section id="rsvp" className="section-spacing section-padding bg-ivory">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="w-20 h-20 rounded-full bg-muted-gold/20 flex items-center justify-center mx-auto mb-8">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 16L14 22L24 10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h2 className="font-serif text-display text-charcoal mb-6">
              Thank You!
            </h2>
            <p className="font-sans text-body-lg text-charcoal-light mb-8">
              We've received your RSVP. We can't wait to celebrate with you!
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="luxury-button"
            >
              Submit Another Response
            </button>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section id="rsvp" className="section-spacing section-padding bg-ivory">
      <div className="max-w-3xl mx-auto">
        <motion.div
          ref={headerRef}
          initial="hidden"
          animate={headerControls}
          variants={fadeUpVariants}
          className="text-center mb-12 md:mb-16"
        >
          <p className="font-sans text-sm tracking-[0.3em] uppercase text-muted-gold mb-4">
            Join Us
          </p>
          <h2 className="font-serif text-display text-charcoal mb-6">
            RSVP
          </h2>
          <p className="font-sans text-body-lg text-charcoal-light max-w-xl mx-auto">
            We would be honored by your presence. Please let us know if you'll be joining us.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          onSubmit={handleSubmit}
          className="bg-soft-beige rounded-4xl p-8 md:p-12 lg:p-16"
        >
          <div className="space-y-6 md:space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-sans text-charcoal-light mb-3 tracking-wide">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="luxury-input"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-sans text-charcoal-light mb-3 tracking-wide">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="luxury-input"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-sans text-charcoal-light mb-4 tracking-wide">
                Will you be attending? *
              </label>
              <div className="flex flex-wrap gap-4">
                {[
                  { value: 'yes', label: 'Joyfully Accept' },
                  { value: 'no', label: 'Regretfully Decline' },
                ].map(option => (
                  <label
                    key={option.value}
                    className={`flex-1 min-w-[180px] flex items-center justify-center gap-3 px-6 py-4
                              rounded-2xl cursor-pointer transition-all duration-300 ${
                      formData.attending === option.value
                        ? 'bg-charcoal text-ivory'
                        : 'bg-ivory text-charcoal hover:bg-champagne'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attending"
                      value={option.value}
                      checked={formData.attending === option.value}
                      onChange={handleChange}
                      className="sr-only"
                      required
                    />
                    <span className="font-sans text-sm tracking-wide">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {formData.attending === 'yes' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                className="grid md:grid-cols-2 gap-6"
              >
                <div>
                  <label htmlFor="guestCount" className="block text-sm font-sans text-charcoal-light mb-3 tracking-wide">
                    Number of Guests
                  </label>
                  <select
                    id="guestCount"
                    name="guestCount"
                    value={formData.guestCount}
                    onChange={handleChange}
                    className="luxury-input appearance-none"
                  >
                    {[1, 2, 3, 4, 5].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="dietary" className="block text-sm font-sans text-charcoal-light mb-3 tracking-wide">
                    Dietary Requirements
                  </label>
                  <input
                    type="text"
                    id="dietary"
                    name="dietary"
                    value={formData.dietary}
                    onChange={handleChange}
                    placeholder="Any allergies or preferences"
                    className="luxury-input"
                  />
                </div>
              </motion.div>
            )}

            <div>
              <label htmlFor="message" className="block text-sm font-sans text-charcoal-light mb-3 tracking-wide">
                Message for the Couple
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                placeholder="Share your thoughts or well wishes..."
                className="luxury-input resize-none"
              />
            </div>

            <div className="pt-4">
              <button type="submit" className="luxury-button w-full md:w-auto md:px-16">
                Send Response
              </button>
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  )
}
