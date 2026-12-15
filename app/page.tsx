import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import DevOps from '@/components/DevOps';
import Education from '@/components/Education';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import MobileDock from '@/components/MobileDock';
import Toaster from '@/components/Toaster';

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <DevOps />
        <Education />
        <Contact />
      </main>
      <Footer />
      <MobileDock />
      <Toaster />
    </>
  );
}
