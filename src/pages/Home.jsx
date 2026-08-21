import Hero from "../sections/Hero";
import SearchFilterBar from "../components/SearchFilterBar";
import About from "../sections/About";
import Showcase from "../sections/Showcase";
import Cities from "../sections/Cities";
import Properties from "../sections/Properties";
import Agents from "../sections/Agents";
import Testimonials from "../sections/Testimonials";
import CTABanner from "../sections/CTABanner";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <SearchFilterBar />
      <About />
      <Showcase />
      <Cities />
      <Properties />
      <Agents />
      <Testimonials />
      <CTABanner />
      <Footer />
    </>
  );
}
