import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Marquee from './components/Marquee';
import Services from './components/Services';
import Work from './components/Work';
import About from './components/About';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function scrollToSection(name) {
  const id = name.toLowerCase();
  const el = document.getElementById(id);
  if (el) {
    const offset = 80;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

export default function App() {
  return (
    <>
      <Cursor />
      <Navbar onNav={scrollToSection} />
      <main>
        <Hero onNav={scrollToSection} />
        <Stats />
        <Marquee />
        <Services />
        <Work />
        <About />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer onNav={scrollToSection} />
    </>
  );
}
