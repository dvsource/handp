import { motion } from 'framer-motion'
import { useScrollAnimation, fadeUpVariants, slideInLeftVariants, slideInRightVariants } from '../hooks/useScrollAnimation'

const timelineEvents = [
  {
    year: '2018',
    title: 'First Met',
    description: 'A chance encounter at a mutual friend\'s gallery opening. What started as a conversation about art turned into coffee, then dinner, then countless late-night talks.',
    image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800&auto=format&fit=crop',
  },
  {
    year: '2019',
    title: 'First Trip Together',
    description: 'We escaped to the coast of Portugal. Two weeks of exploring cobblestone streets, seaside dinners, and falling deeper in love with each adventure.',
    image: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=800&auto=format&fit=crop',
  },
  {
    year: '2022',
    title: 'The Proposal',
    description: 'Under a canopy of stars on our favorite hiking trail, Daniel asked the question. Through happy tears and trembling hands, Emma said yes.',
    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop',
  },
  {
    year: '2024',
    title: 'Our Engagement',
    description: 'We celebrated our love with family and friends, counting down the days until we become one. The journey to forever has never felt more beautiful.',
    image: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?q=80&w=800&auto=format&fit=crop',
  },
]

function TimelineCard({ event, index }: { event: typeof timelineEvents[0]; index: number }) {
  const isEven = index % 2 === 0
  const { ref, controls } = useScrollAnimation({ threshold: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={isEven ? slideInLeftVariants : slideInRightVariants}
      className={`relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
        isEven ? '' : 'lg:direction-rtl'
      }`}
    >
      <div className={`${isEven ? 'lg:text-right' : 'lg:text-left lg:order-2'}`}>
        <span className="inline-block font-serif text-5xl md:text-6xl text-muted-gold/60 mb-4">
          {event.year}
        </span>
        <h3 className="font-serif text-heading text-charcoal mb-4">
          {event.title}
        </h3>
        <p className="font-sans text-body-lg text-charcoal-light leading-relaxed max-w-md mx-auto lg:mx-0">
          {event.description}
        </p>
      </div>

      <div className={`relative ${isEven ? 'lg:order-2' : ''}`}>
        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden group">
          <motion.img
            src={event.image}
            alt={event.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-luxury group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent" />
        </div>
      </div>
    </motion.div>
  )
}

export default function LoveStory() {
  const { ref: headerRef, controls: headerControls } = useScrollAnimation()

  return (
    <section id="story" className="section-spacing section-padding bg-ivory">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={headerRef}
          initial="hidden"
          animate={headerControls}
          variants={fadeUpVariants}
          className="text-center mb-20 md:mb-32"
        >
          <p className="font-sans text-sm tracking-[0.3em] uppercase text-muted-gold mb-4">
            Our Journey
          </p>
          <h2 className="font-serif text-display text-charcoal">
            A Love Story
          </h2>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-muted-gold/30 to-transparent" />

          <div className="space-y-24 md:space-y-32 lg:space-y-40">
            {timelineEvents.map((event, index) => (
              <TimelineCard key={event.year} event={event} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
