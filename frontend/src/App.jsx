import { useState } from "react";
import { useScrollFade } from "./hooks/useScrollFade";
import "./styles/global.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ServiceModal from "./components/ServiceModal";

import Hero from "./sections/Hero";
import Services from "./sections/Services";
import Packages from "./sections/Packages";
import BuildYourOwn from "./sections/BuildYourOwn";
import Gallery from "./sections/Gallery";
import HowItWorks from "./sections/HowItWorks";
import Testimonials from "./sections/Testimonials";
import Contact from "./sections/Contact";

export default function App() {
  const [activeService, setActiveService] = useState(null);
  useScrollFade();

  return (
    <>
      <Navbar />
      <Hero />
      <Services onServiceClick={setActiveService} />
      <Packages />
      <BuildYourOwn />
      <Gallery />
      <HowItWorks />
      <Testimonials />
      <Contact />
      <Footer />
      <ServiceModal service={activeService} onClose={() => setActiveService(null)} />
    </>
  );
}
