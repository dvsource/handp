import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const memoriesData = [
  {
    id: 1,
    title: "Coffee Date",
    event: "First Date",
    image: "https://images.unsplash.com/photo-1554118811-9bfe8d2c87c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
  },
  {
    id: 2,
    title: "Paris Sunset",
    event: "First Trip",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2073&q=80"
  },
  {
    id: 3,
    title: "Beach Walk",
    event: "Summer 2020",
    image: "https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
  },
  {
    id: 4,
    title: "Mountain Hike",
    event: "Adventure",
    image: "https://images.unsplash.com/photo-1464822759844-d150ad6d1a4a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80"
  },
  {
    id: 5,
    title: "Birthday Surprise",
    event: "Celebration",
    image: "https://images.unsplash.com/photo-1533174072545-fa3949d0c043?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
  },
  {
    id: 6,
    title: "Anniversary",
    event: "Special Moments",
    image: "https://images.unsplash.com/photo-1523425466111-445546f2e9f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
  },
  {
    id: 7,
    title: "Winter Wonderland",
    event: "Seasons",
    image: "https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80"
  },
  {
    id: 8,
    title: "City Lights",
    event: "Night Out",
    image: "https://images.unsplash.com/photo-1519451245450-123314bdf7ac?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
  },
  {
    id: 9,
    title: "Garden Party",
    event: "Summer 2021",
    image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
  }
]

const events = ["All", "First Date", "First Trip", "Summer 2020", "Adventure", "Celebration", "Special Moments", "Seasons", "Night Out", "Summer 2021"]

const MemoryCard = ({ memory, index }: { memory: typeof memoriesData[0], index: number }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const heights = [80, 96, 64, 80, 96, 64, 80, 96, 80]
  const height = heights[index % heights.length]

  return (
    <motion.div
      ref={ref}
      className="group cursor-pointer overflow-hidden rounded-xl shadow-lg"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      <div className="relative h-${height} overflow-hidden">
        <motion.img
          src={memory.image}
          alt={memory.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-white font-serif text-lg mb-1">{memory.title}</h3>
          <p className="text-white/80 text-sm">{memory.event}</p>
        </div>
      </div>
    </motion.div>
  )
}

const MemoriesGallery = () => {
  const [selectedEvent, setSelectedEvent] = useState("All")
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const filteredMemories = selectedEvent === "All" 
    ? memoriesData 
    : memoriesData.filter(memory => memory.event === selectedEvent)

  return (
    <section id="gallery" className="min-h-screen py-20 bg-warm-gray">
      <div className="section-padding max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <h2 className="cinematic-text text-charcoal mb-6">Memories</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A collection of precious moments we've shared along the way
          </p>
        </motion.div>

        {/* Filter buttons */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {events.map((event) => (
            <motion.button
              key={event}
              onClick={() => setSelectedEvent(event)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedEvent === event
                  ? 'bg-muted-gold text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-champagne hover:text-charcoal'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {event}
            </motion.button>
          ))}
        </motion.div>

        {/* Masonry grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMemories.map((memory, index) => (
            <MemoryCard key={memory.id} memory={memory} index={index} />
          ))}
        </div>

        {filteredMemories.length === 0 && (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-gray-500 text-lg">No memories found for this event.</p>
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default MemoriesGallery