import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import CallToAction from './components/CallToAction';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import StickyButton from './components/StickyButton';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <Portfolio />
      <Services />
      <Process />
      <Testimonials />
      <CallToAction />
      <FAQ />
      <Contact />
      <StickyButton />
    </div>
  );
}

export default App;