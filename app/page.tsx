import Navbar from"@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Impact from "@/components/home/Impact";
import Projects from "@/components/home/Projects";
import CSR from "@/components/home/CSR";
import Volunteer from "@/components/home/Volunteer";
import Gallery from "@/components/home/Gallery";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import Contact from "@/components/home/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <> 
       <Navbar />
       <Hero />
       <About />
       <Impact />
       <Projects />
       <CSR />
       <Volunteer />
       <Gallery />
       <Testimonials />
       <FAQ />
       <Contact />
       <Footer />
    </>
  );
}