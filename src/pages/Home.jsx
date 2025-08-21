import BusinessAccordion from "../components/businessAccordion/BusinessAccordion";
import BusinessSection from "../components/businessSection/BusinessSection";
import CareersSection from "../components/careersSection/CareersSection";
import Hero from "../components/heroSection/Hero";
import ImpactSection from "../components/impactSection/ImpactSection";
import Slideshow from "../components/slideSection/Slideshow";

const Home = () => {
  return (
    <div className="antialiased">
      <Hero />
      <Slideshow />
      <BusinessSection />
      <BusinessAccordion />
      <CareersSection />
      <ImpactSection />
    </div>
  );
};

export default Home;
