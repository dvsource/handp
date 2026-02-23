import './globals.css'
import Hero from './components/Hero'
import LoveStory from './components/LoveStory'
import PreWeddingCinema from './components/PreWeddingCinema'
import MemoriesGallery from './components/MemoriesGallery'
import WeddingDayLiveWall from './components/WeddingDayLiveWall'
import RSVP from './components/RSVP'
import InvitationDownload from './components/InvitationDownload'
import ContactDetails from './components/ContactDetails'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <LoveStory />
      <PreWeddingCinema />
      <MemoriesGallery />
      <WeddingDayLiveWall />
      <RSVP />
      <InvitationDownload />
      <ContactDetails />
      <Footer />
    </div>
  )
}