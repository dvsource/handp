import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const Footer = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <footer id="footer" className="relative min-h-screen bg-charcoal text-white overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/90 to-charcoal" />
      </div>

      {/* Floating particles animation */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 0.5, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.5 }}
          >
            {/* Names with animated underline */}
            <div className="relative inline-block mb-8">
              <motion.h1 
                className="cinematic-text text-white mb-6"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.5, duration: 1.5 }}
              >
                Emma & Daniel
              </motion.h1>
              <motion.div
                className="absolute bottom-0 left-0 w-full h-0.5 bg-muted-gold"
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
              />
            </div>

            {/* Wedding date with subtle animation */}
            <motion.div
              className="space-y-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 1.5 }}
            >
              <p className="text-2xl md:text-3xl font-light">14 June 2026</p>
              <p className="text-lg text-champagne">Rosewood Garden Estate</p>
              <div className="flex items-center justify-center space-x-2 mt-6">
                <div className="w-8 h-0.5 bg-muted-gold/50" />
                <span className="text-sm uppercase tracking-wider text-white/60">Forever Begins</span>
                <div className="w-8 h-0.5 bg-muted-gold/50" />
              </div>
            </motion.div>

            {/* Thank you message */}
            <motion.p
              className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed mb-12"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1.2, duration: 1.5 }}
            >
              Thank you for being part of our journey and celebrating our love
            </motion.p>

            {/* Social/Contact links with hover effects */}
            <motion.div
              className="flex justify-center space-x-8 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.4, duration: 1.5 }}
            >
              {['Email', 'Instagram', 'Location'].map((item, index) => (
                <motion.a
                  key={item}
                  href="#"
                  className="text-white/60 hover:text-muted-gold transition-colors duration-300 group"
                  whileHover={{ y: -2 }}
                >
                  <div className="flex items-center space-x-2">
                    <span>{item}</span>
                    <motion.span
                      className="inline-block"
                      initial={{ x: 0 }}
                      animate={inView ? { x: [0, 3, 0] } : {}}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity, 
                        delay: index * 0.2,
                        ease: "easeInOut"
                      }}
                    >
                      →
                    </motion.span>
                  </div>
                </motion.a>
              ))}
            </motion.div>

            {/* Copyright with fade in */}
            <motion.div
              className="text-sm text-white/40"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1.6, duration: 1.5 }}
            >
              <p>© 2026 Emma & Daniel. Made with love.</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll to top button */}
      <motion.a
        href="#hero"
        className="absolute bottom-8 right-8 w-12 h-12 bg-muted-gold/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-muted-gold transition-colors"
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 2, duration: 1 }}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </motion.a>
    </footer>
  )
}

export default Footer