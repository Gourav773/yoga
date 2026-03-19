import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Classes from "../components/Classes";
import Testimonials from "../components/Testimonials";
import Booking from "../components/Booking";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";



export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <Classes />
      <Testimonials />
      <Booking />
      <Gallery />
      <Footer />
    </>
  );
}