import React from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import MenuSection from './components/MenuSection.jsx';
import About from './components/About.jsx';
import Gallery from './components/Gallery.jsx';
import ReservationForm from './components/ReservationForm.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-ink bg-radial-warm text-rice">
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <About />
        <Gallery />
        <ReservationForm />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
