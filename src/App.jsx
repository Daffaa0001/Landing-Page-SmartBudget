import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Import Komponen Halaman
import Hero from './components/Hero';
import Features from './components/Features'; // Halaman Fitur Lengkap
import Steps from './components/Steps';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Contact from './components/Contact';
import CTA from './components/CTA';

// Import Komponen Khusus Home (Teaser, Trust, FAQ)
import { Stats, Comparison, FAQ, TrustedBy, MobileShowcase } from './components/HomeExtra';

// === HALAMAN HOME: Fokus ke "Kenapa harus pakai?" (5 Section + Hero + CTA) ===
const HomePage = () => (
  <>
    <Hero />
    <TrustedBy />      {/* 1. Mitra */}
    <Stats />          {/* 2. Statistik */}
    <Comparison />     {/* 3. Masalah vs Solusi */}
    <MobileShowcase /> {/* 4. Teaser Produk (HP) */}
    <FAQ />            {/* 5. Tanya Jawab */}
    <CTA />            {/* 6. Ajakan Akhir */}
  </>
);

function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      
      <div style={{ flex: 1 }}> 
        <Routes>
          {/* Halaman Home: Kontennya BEDA dengan halaman Fitur */}
          <Route path="/" element={<HomePage />} />
          
          {/* Halaman Fitur: Isinya Deep Dive Teknis */}
          <Route path="/fitur" element={<Features />} />
          
          <Route path="/cara-kerja" element={<Steps />} />
          <Route path="/testimoni" element={<Testimonials />} />
          <Route path="/tentang" element={<About />} />
          <Route path="/kontak" element={<Contact />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;