import CustomCursor from './components/CustomCursor';
import MouseSpotlight from './components/MouseSpotlight';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import FeaturedProject from './components/FeaturedProject';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Cybersecurity from './components/Cybersecurity';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Background: ambient blobs + grid
function Background() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Grid */}
      <div className="absolute inset-0 bg-grid opacity-60" />

      {/* Ambient blobs */}
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          left: '-10%',
          width: '60vw',
          height: '60vh',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(10,70,76,0.35), transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '-15%',
          width: '50vw',
          height: '50vh',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(8,58,64,0.3), transparent 70%)',
          filter: 'blur(100px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '40%',
          left: '30%',
          width: '40vw',
          height: '40vh',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(10,70,76,0.1), transparent 70%)',
          filter: 'blur(120px)',
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <div
      className="relative min-h-screen"
      style={{ background: 'var(--bg-primary)' }}
    >
      <Background />
      <MouseSpotlight />
      <CustomCursor />

      <div className="relative z-10">
        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <FeaturedProject />
          <Projects />
          <Journey />
          <Cybersecurity />
          <Contact />
        </main>

        <Footer />
      </div>
    </div>
  );
}
