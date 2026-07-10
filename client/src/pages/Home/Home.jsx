import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import Stats from "../../components/Stats/Stats";
import Features from "../../components/Features/Features";
import Facilities from "../../components/Facilities/Facilities";
import Pricing from "../../components/Pricing/Pricing";
import Gallery from "../../components/Gallery/Gallery";
import Testimonials from "../../components/Testimonials/Testimonials";
import Contact from "../../components/Contact/Contact";
import Footer from "../../components/Footer/Footer";

function Home() {
  return (
    
      <>
        <Navbar />
        <Hero />
        <Stats />
        <Features />
        <Facilities />
        <Gallery />
        <Pricing />
        <Testimonials />
        <Contact />
        <Footer />
      </>
    
  );
}

export default Home;
