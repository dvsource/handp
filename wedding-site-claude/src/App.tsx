import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Hero from './components/Hero'
import LoveStory from './components/LoveStory'
import PreWeddingCinema from './components/PreWeddingCinema'
import MemoriesGallery from './components/MemoriesGallery'
import LiveWall from './components/LiveWall'
import RSVP from './components/RSVP'
import InvitationDownload from './components/InvitationDownload'
import ContactDetails from './components/ContactDetails'
import Footer from './components/Footer'
import Navigation from './components/Navigation'
import Lightbox from './components/Lightbox'

export interface LightboxImage {
  src: string
  alt: string
}

function App() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxImages, setLightboxImages] = useState<LightboxImage[]>([])
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const openLightbox = (images: LightboxImage[], index: number) => {
    setLightboxImages(images)
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
  }

  return (
    <div className="relative">
      <div className="grain-overlay" />

      <Navigation />

      <main>
        <Hero />
        <LoveStory />
        <PreWeddingCinema onImageClick={openLightbox} />
        <MemoriesGallery onImageClick={openLightbox} />
        <LiveWall />
        <RSVP />
        <InvitationDownload />
        <ContactDetails />
      </main>

      <Footer />

      <AnimatePresence>
        {lightboxOpen && (
          <Lightbox
            images={lightboxImages}
            currentIndex={lightboxIndex}
            onClose={closeLightbox}
            onIndexChange={setLightboxIndex}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
