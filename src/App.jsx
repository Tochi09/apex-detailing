import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Results from './components/Results';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Reveal from './components/Reveal';

export default function App() {
  const [selectedBooking, setSelectedBooking] = useState(
    'Stage 1 Paint Enhancement — Coupe / Sedan ($450)'
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar />
      <main>
        <Hero />
        <Reveal>
          <Services onSelectPackage={setSelectedBooking} />
        </Reveal>
        <Reveal><Results /></Reveal>
        <Reveal><Reviews /></Reveal>
        <Reveal><FAQ /></Reveal>
        <Reveal>
          <Contact
            selectedBooking={selectedBooking}
            setSelectedBooking={setSelectedBooking}
          />
        </Reveal>
      </main>
      <Footer />
    </div>
  );
}