
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AdoptionGallery from './components/AdoptionGallery';
import AboutUs from './components/AboutUs';
import PetServices from './components/PetServices';
import Donate from './components/Donate';
import Contact from './components/Contact';
import GeminiPetAssistant from './components/GeminiPetAssistant';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col scroll-smooth">
      <Navbar />
      
      <main className="flex-grow">
        <section id="home">
          <Hero />
        </section>

        <section id="adopt" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-slate-800 mb-4">I Nostri Amici in Attesa</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Ogni animale ha una storia. Trova il compagno perfetto per la tua vita e regalagli una seconda possibilità.
              </p>
            </div>
            <AdoptionGallery />
          </div>
        </section>

        <section id="services" className="py-20 bg-slate-50">
          <PetServices />
        </section>

        <section id="assistant" className="py-20 bg-emerald-50">
          <div className="container mx-auto px-4">
            <GeminiPetAssistant />
          </div>
        </section>

        <section id="about" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <AboutUs />
          </div>
        </section>

        <section id="donate" className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <Donate />
          </div>
        </section>

        <section id="contact" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <Contact />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
