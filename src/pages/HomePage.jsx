import TopBar from '../components/TopBar.jsx';
import Header from '../components/Header.jsx';
import Hero from '../components/Hero.jsx';
import TrustStrip from '../components/TrustStrip.jsx';
import Services from '../components/Services.jsx';
import HowItWorks from '../components/HowItWorks.jsx';
import BedSoreCare from '../components/BedSoreCare.jsx';
import Team from '../components/Team.jsx';
import CareStandards from '../components/CareStandards.jsx';
import WhyHomeCare from '../components/WhyHomeCare.jsx';
import Testimonials from '../components/Testimonials.jsx';
import ServiceAreas from '../components/ServiceAreas.jsx';
import Faq from '../components/Faq.jsx';
import Booking from '../components/Booking.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import useReveal from '../hooks/useReveal.js';
import useCleanAnchors from '../hooks/useCleanAnchors.js';

// The order of sections on the home page. Reorder or remove lines here.
export default function HomePage() {
  useReveal();
  useCleanAnchors();

  return (
    <>
      <TopBar />
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <WhyHomeCare />
        <BedSoreCare />
        <CareStandards />
        <Team />
        <Testimonials />
        <HowItWorks />
        <ServiceAreas />
        <Faq />
        <Booking />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
