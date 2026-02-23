import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const timelineEvents = [
  {
    year: '2018',
    title: 'First Met',
    description: 'A chance encounter that changed everything',
    image: 'https://images.unsplash.com/photo-1511308724740-3809c0d8eafb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1944&q=80'
  },
  {
    year: '2019',
    title: 'First Trip',
    description: 'Our adventure together began',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
  },
  {
    year: '2022',
    title: 'Proposal',
    description: 'The moment we said forever',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
  },
  {
    year: '2024',
    title: 'Engagement',
    description: 'Planning our forever together',
    image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80'
  }
]

const TimelineEvent = ({ event, index }: { event: typeof timelineEvents[0], index: number }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  })

  const isLeft = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      className={`flex items-center ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} mb-16`}
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2 }}
    >
      {/* Content */}
      <motion.div 
        className={`w-full md:w-5/12 ${isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
      >
        <span className="text-muted-gold font-medium text-lg">{event.year}</span>
        <h3 className="text-2xl md:text-3xl font-serif mb-2 mt-1">{event.title}</h3>
        <p className="text-gray-600 leading-relaxed">{event.description}</p>
      </motion.div>

      {/* Center dot and line */}
      <div className="hidden md:flex w-2/12 justify-center relative">
        <div className="w-4 h-4 bg-muted-gold rounded-full z-10" />
        <div className="absolute w-0.5 bg-champagne/30 top-4" style={{ height: '100%' }} />
      </div>

      {/* Image */}
      <motion.div 
        className="w-full md:w-5/12 mt-4 md:mt-0"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8, delay: index * 0.2 + 0.5 }}
      >
        <div className="luxury-card">
          <img 
            src={event.image} 
            alt={event.title}
            className="w-full h-64 object-cover rounded-xl"
          />
        </div>
      </motion.div>
    </motion.div>
  )
}

const LoveStory = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="love-story" className="min-h-screen bg-warm-gray py-20">
      <div className="section-padding max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <h2 className="cinematic-text text-charcoal mb-6">Our Love Story</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A journey of moments that brought us to this beautiful beginning
          </p>
        </motion.div>

        <div className="relative">
          {timelineEvents.map((event, index) => (
            <TimelineEvent key={event.year} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default LoveStory