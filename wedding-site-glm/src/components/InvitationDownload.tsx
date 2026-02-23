import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const InvitationDownload = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const handleDownload = () => {
    // In a real app, this would trigger an actual PDF download
    const link = document.createElement('a')
    link.href = '#'
    link.download = 'emma-daniel-wedding-invitation.pdf'
    link.click()
  }

  return (
    <section id="invitation" className="min-h-screen py-20 bg-white">
      <div className="section-padding max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <h2 className="cinematic-text text-charcoal mb-6">Invitation</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Download your official wedding invitation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Invitation Preview */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="luxury-card p-8 md:p-12 bg-gradient-to-br from-ivory to-champagne/20">
              {/* Simulated invitation design */}
              <div className="text-center space-y-8">
                <div>
                  <h3 className="text-4xl font-serif text-charcoal mb-4">Emma & Daniel</h3>
                  <div className="w-32 h-0.5 bg-muted-gold mx-auto mb-4" />
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Together with their families<br />
                    invite you to celebrate their wedding
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-2xl font-light">Saturday</p>
                  <p className="text-3xl font-serif text-muted-gold">14 June 2026</p>
                  <p className="text-lg">at 4:00 in the afternoon</p>
                </div>

                <div className="space-y-1">
                  <p className="font-medium">Rosewood Garden Estate</p>
                  <p className="text-gray-600">123 Garden Lane, Bloomfield</p>
                </div>

                <div className="pt-8 border-t border-champagne/30">
                  <p className="text-sm text-gray-500 font-light">
                    Reception to follow
                  </p>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-16 h-16 border-2 border-muted-gold/20 rounded-full" />
              <div className="absolute bottom-4 left-4 w-12 h-12 border-2 border-muted-gold/20 rounded-full" />
            </div>

            {/* Floating effect */}
            <motion.div
              className="absolute -top-4 -right-4 w-24 h-24 bg-muted-gold/10 rounded-full blur-xl"
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
          </motion.div>

          {/* Download Information */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div>
              <h3 className="text-2xl font-serif mb-4">Your Invitation Awaits</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Download a beautifully designed PDF version of your wedding invitation. 
                Perfect for saving, printing, or sharing with family and friends.
              </p>
              
              <div className="space-y-4 text-sm text-gray-500">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-muted-gold rounded-full" />
                  <span>High-resolution design suitable for printing</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-muted-gold rounded-full" />
                  <span>Includes all wedding details and venue information</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-muted-gold rounded-full" />
                  <span>Elegant typography matching our wedding theme</span>
                </div>
              </div>
            </div>

            <motion.button
              onClick={handleDownload}
              className="w-full bg-muted-gold text-white py-5 text-lg rounded-xl font-medium hover:bg-opacity-90 transition-colors shadow-lg flex items-center justify-center space-x-3"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Download Invitation</span>
            </motion.button>

            <div className="text-center">
              <p className="text-sm text-gray-500">
                Need help? Contact us at hello@emmaanddaniel.wedding
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default InvitationDownload