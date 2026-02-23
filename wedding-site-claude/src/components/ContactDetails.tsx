import { motion } from 'framer-motion'
import { useScrollAnimation, fadeUpVariants, staggerContainer } from '../hooks/useScrollAnimation'

const scheduleItems = [
  { time: '4:00 PM', event: 'Ceremony Begins' },
  { time: '5:00 PM', event: 'Cocktail Hour' },
  { time: '6:00 PM', event: 'Reception & Dinner' },
  { time: '8:00 PM', event: 'Dancing & Celebration' },
  { time: '11:00 PM', event: 'Grand Farewell' },
]

const contactInfo = [
  { label: 'For general inquiries', name: 'Sarah Mitchell (Wedding Coordinator)', phone: '+1 (555) 123-4567', email: 'sarah@rosewoodweddings.com' },
  { label: 'For accommodations', name: 'The Grand Hotel', phone: '+1 (555) 987-6543', email: 'reservations@grandhotel.com' },
]

export default function ContactDetails() {
  const { ref: headerRef, controls: headerControls } = useScrollAnimation()

  return (
    <section id="details" className="section-spacing section-padding bg-ivory">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={headerRef}
          initial="hidden"
          animate={headerControls}
          variants={fadeUpVariants}
          className="text-center mb-16 md:mb-24"
        >
          <p className="font-sans text-sm tracking-[0.3em] uppercase text-muted-gold mb-4">
            Everything You Need
          </p>
          <h2 className="font-serif text-display text-charcoal">
            Wedding Details
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid lg:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-24"
        >
          <motion.div variants={fadeUpVariants} className="bg-soft-beige rounded-3xl p-8 md:p-10">
            <h3 className="font-serif text-2xl text-charcoal mb-8">
              The Venue
            </h3>

            <div className="aspect-video rounded-2xl overflow-hidden mb-6 bg-warm-gray/20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0673431806926!2d-122.41941568468157!3d37.77492977975892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sTwitter%20HQ!5e0!3m2!1sen!2sus!4v1635959481991!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Venue Location"
              />
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-serif text-lg text-charcoal mb-1">Rosewood Garden Estate</h4>
                <p className="font-sans text-charcoal-light">123 Garden Lane, Meadowbrook, CA 94102</p>
              </div>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-sans text-muted-gold hover:text-charcoal transition-colors"
              >
                Get Directions
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 12L12 4M12 4H6M12 4V10" />
                </svg>
              </a>
            </div>
          </motion.div>

          <motion.div variants={fadeUpVariants} className="bg-soft-beige rounded-3xl p-8 md:p-10">
            <h3 className="font-serif text-2xl text-charcoal mb-8">
              Schedule
            </h3>

            <div className="space-y-0">
              {scheduleItems.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-6 py-4 ${
                    index !== scheduleItems.length - 1 ? 'border-b border-charcoal/10' : ''
                  }`}
                >
                  <span className="font-serif text-lg text-muted-gold w-24 flex-shrink-0">
                    {item.time}
                  </span>
                  <span className="font-sans text-charcoal">
                    {item.event}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <motion.div variants={fadeUpVariants} className="bg-champagne/30 rounded-3xl p-8 md:p-10">
            <div className="w-14 h-14 rounded-full bg-ivory flex items-center justify-center mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2L14 8H20L15 12L17 18L12 14L7 18L9 12L4 8H10L12 2Z" />
              </svg>
            </div>
            <h3 className="font-serif text-xl text-charcoal mb-3">Dress Code</h3>
            <p className="font-sans text-charcoal-light leading-relaxed">
              Formal attire requested. Ladies in floor-length gowns or elegant cocktail dresses.
              Gentlemen in suits or tuxedos. Garden-appropriate footwear recommended.
            </p>
          </motion.div>

          <motion.div variants={fadeUpVariants} className="bg-champagne/30 rounded-3xl p-8 md:p-10">
            <div className="w-14 h-14 rounded-full bg-ivory flex items-center justify-center mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 9L12 2L21 9V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V9Z" />
                <path d="M9 21V12H15V21" />
              </svg>
            </div>
            <h3 className="font-serif text-xl text-charcoal mb-3">Accommodations</h3>
            <p className="font-sans text-charcoal-light leading-relaxed">
              We've reserved a block of rooms at The Grand Hotel with a special rate.
              Use code <span className="font-medium text-charcoal">EMMADANIEL24</span> when booking.
            </p>
          </motion.div>

          <motion.div variants={fadeUpVariants} className="bg-champagne/30 rounded-3xl p-8 md:p-10 md:col-span-2 lg:col-span-1">
            <div className="w-14 h-14 rounded-full bg-ivory flex items-center justify-center mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6V12L16 14" />
              </svg>
            </div>
            <h3 className="font-serif text-xl text-charcoal mb-3">Parking & Transport</h3>
            <p className="font-sans text-charcoal-light leading-relaxed">
              Complimentary valet parking available. Shuttle service runs between The Grand Hotel
              and the venue every 30 minutes from 3:00 PM.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-16 md:mt-24"
        >
          <h3 className="font-serif text-2xl text-charcoal text-center mb-10">
            Questions? Reach Out
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {contactInfo.map((contact, index) => (
              <div key={index} className="bg-soft-beige rounded-2xl p-6 md:p-8">
                <p className="text-sm font-sans text-muted-gold mb-3 uppercase tracking-wider">
                  {contact.label}
                </p>
                <h4 className="font-serif text-lg text-charcoal mb-4">{contact.name}</h4>
                <div className="space-y-2 text-sm font-sans text-charcoal-light">
                  <a href={`tel:${contact.phone}`} className="block hover:text-charcoal transition-colors">
                    {contact.phone}
                  </a>
                  <a href={`mailto:${contact.email}`} className="block hover:text-charcoal transition-colors">
                    {contact.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
