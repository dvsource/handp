import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const ContactDetails = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const schedule = [
    { time: "4:00 PM", event: "Guests Arrive" },
    { time: "4:30 PM", event: "Ceremony Begins" },
    { time: "5:00 PM", event: "Cocktail Hour" },
    { time: "6:30 PM", event: "Reception Dinner" },
    { time: "8:00 PM", event: "Dancing & Celebrations" },
    { time: "11:00 PM", event: "Evening Concludes" }
  ]

  const contacts = [
    { name: "Emma", phone: "+1 (555) 123-4567", role: "Bride" },
    { name: "Daniel", phone: "+1 (555) 987-6543", role: "Groom" },
    { name: "Sarah", phone: "+1 (555) 246-8135", role: "Wedding Coordinator" }
  ]

  return (
    <section id="contact" className="min-h-screen py-20 bg-warm-gray">
      <div className="section-padding max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <h2 className="cinematic-text text-charcoal mb-6">Details</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to know for our special day
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Venue Information */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="luxury-card h-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Map Area */}
                <div className="space-y-6">
                  <h3 className="text-2xl font-serif mb-4">Venue</h3>
                  <div className="relative h-64 rounded-xl overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1469371670807-013ccf25f16a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                      alt="Rosewood Garden Estate"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <motion.button
                        className="bg-white/90 text-charcoal px-6 py-3 rounded-lg font-medium backdrop-blur-sm"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        View Map
                      </motion.button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-serif text-xl">Rosewood Garden Estate</h4>
                    <p className="text-gray-600">123 Garden Lane</p>
                    <p className="text-gray-600">Bloomfield, BF 12345</p>
                    <div className="pt-2">
                      <a 
                        href="#" 
                        className="text-muted-gold hover:text-opacity-80 transition-colors"
                      >
                        Get Directions →
                      </a>
                    </div>
                  </div>
                </div>

                {/* Schedule */}
                <div className="space-y-6">
                  <h3 className="text-2xl font-serif mb-4">Schedule</h3>
                  <div className="space-y-4">
                    {schedule.map((item, index) => (
                      <motion.div
                        key={item.time}
                        className="flex items-start space-x-4"
                        initial={{ opacity: 0, x: 20 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.3 + (index * 0.1) }}
                      >
                        <div className="w-16 text-muted-gold font-medium">{item.time}</div>
                        <div className="flex-1 pb-4 border-b border-champagne/20">
                          <p className="text-gray-700">{item.event}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Additional Details */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Dress Code */}
            <div className="luxury-card">
              <h3 className="text-2xl font-serif mb-4">Dress Code</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-muted-gold rounded-full" />
                  <span className="text-gray-700">Cocktail Attire</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-muted-gold rounded-full" />
                  <span className="text-gray-700">Formal & Festive</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-muted-gold rounded-full" />
                  <span className="text-gray-700">Garden Party Elegant</span>
                </div>
                <p className="text-sm text-gray-500 mt-4">
                  Please avoid white attire for female guests
                </p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="luxury-card">
              <h3 className="text-2xl font-serif mb-4">Contact</h3>
              <div className="space-y-4">
                {contacts.map((contact, index) => (
                  <motion.div
                    key={contact.name}
                    className="flex items-center justify-between"
                    initial={{ opacity: 0, y: 10 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + (index * 0.1) }}
                  >
                    <div>
                      <p className="font-medium">{contact.name}</p>
                      <p className="text-sm text-gray-500">{contact.role}</p>
                    </div>
                    <a 
                      href={`tel:${contact.phone}`}
                      className="text-muted-gold hover:text-opacity-80 transition-colors"
                    >
                      {contact.phone}
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Important Notes */}
            <div className="luxury-card">
              <h3 className="text-2xl font-serif mb-4">Notes</h3>
              <div className="space-y-3 text-sm text-gray-600">
                <p>• The ceremony will take place outdoors, weather permitting</p>
                <p>• Free parking is available on-site</p>
                <p>• The venue is wheelchair accessible</p>
                <p>• Please arrive 30 minutes before the ceremony</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ContactDetails