import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const sampleWishes = [
  {
    id: 1,
    name: "Sarah & Michael",
    message: "Wishing you both a lifetime of love and happiness! Can't wait to celebrate with you.",
    date: "2 days ago"
  },
  {
    id: 2,
    name: "The Johnson Family",
    message: "So excited for your special day! May your marriage be filled with joy and laughter.",
    date: "3 days ago"
  },
  {
    id: 3,
    name: "Emily Chen",
    message: "Two beautiful souls deserve all the happiness in the world. Congratulations!",
    date: "5 days ago"
  }
]

const samplePhotos = [
  {
    id: 1,
    title: "Guest Photo",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
  },
  {
    id: 2,
    title: "Wedding Prep",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80"
  },
  {
    id: 3,
    title: "Celebration",
    image: "https://images.unsplash.com/photo-1533174072545-fa3949d0c043?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
  }
]

const PhotoCard = ({ photo }: { photo: typeof samplePhotos[0] }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <motion.div
      ref={ref}
      className="group cursor-pointer overflow-hidden rounded-xl shadow-lg"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -5 }}
    >
      <div className="relative h-64 overflow-hidden">
        <motion.img
          src={photo.image}
          alt={photo.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 p-4">
          <h3 className="text-white font-medium">{photo.title}</h3>
        </div>
      </div>
    </motion.div>
  )
}

const WishCard = ({ wish }: { wish: typeof sampleWishes[0] }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <motion.div
      ref={ref}
      className="luxury-card mb-4"
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 bg-muted-gold/20 rounded-full flex items-center justify-center">
          <span className="text-muted-gold font-serif text-xl">
            {wish.name.charAt(0)}
          </span>
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-serif text-lg">{wish.name}</h4>
            <span className="text-sm text-gray-500">{wish.date}</span>
          </div>
          <p className="text-gray-600 leading-relaxed">{wish.message}</p>
        </div>
      </div>
    </motion.div>
  )
}

const WeddingDayLiveWall = () => {
  const [activeTab, setActiveTab] = useState('photos')
  const [wishMessage, setWishMessage] = useState('')
  const [wishName, setWishName] = useState('')
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const handleSubmitWish = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would submit to a backend
    setWishMessage('')
    setWishName('')
  }

  return (
    <section id="live-wall" className="min-h-screen py-20 bg-white">
      <div className="section-padding max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <h2 className="cinematic-text text-charcoal mb-6">Live Wall</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Share your photos and wishes with Emma & Daniel on their special day
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div 
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="bg-champagne/20 rounded-full p-1 flex">
            {['photos', 'wishes'].map((tab) => (
              <motion.button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 capitalize ${
                  activeTab === tab
                    ? 'bg-white text-charcoal shadow-lg'
                    : 'text-gray-600 hover:text-charcoal'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {tab}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Photos Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-2xl font-serif mb-6">Photo Upload</h3>
            
            {/* Upload Area */}
            <motion.div 
              className="border-2 border-dashed border-champagne/40 rounded-2xl p-8 text-center mb-6 cursor-pointer hover:border-muted-gold transition-colors"
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-4xl mb-4">📸</div>
              <p className="text-gray-600 mb-2">Drop your photos here</p>
              <p className="text-sm text-gray-500">or click to browse</p>
            </motion.div>

            {/* Photo Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {samplePhotos.map((photo) => (
                <PhotoCard key={photo.id} photo={photo} />
              ))}
            </div>
          </motion.div>

          {/* Wishes Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <h3 className="text-2xl font-serif mb-6">Share Your Wishes</h3>
            
            {/* Wish Form */}
            <form onSubmit={handleSubmitWish} className="luxury-card mb-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={wishName}
                    onChange={(e) => setWishName(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-champagne/30 focus:border-muted-gold focus:outline-none transition-colors"
                    placeholder="Enter your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Message
                  </label>
                  <textarea
                    value={wishMessage}
                    onChange={(e) => setWishMessage(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-champagne/30 focus:border-muted-gold focus:outline-none transition-colors resize-none"
                    placeholder="Share your wishes for the couple..."
                    required
                  />
                </div>
                <motion.button
                  type="submit"
                  className="w-full bg-muted-gold text-white py-3 rounded-lg font-medium hover:bg-opacity-90 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Your Wishes
                </motion.button>
              </div>
            </form>

            {/* Wishes List */}
            <div>
              <h4 className="font-serif text-xl mb-4">Recent Wishes</h4>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {sampleWishes.map((wish) => (
                  <WishCard key={wish.id} wish={wish} />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default WeddingDayLiveWall