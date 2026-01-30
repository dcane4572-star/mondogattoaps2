
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[85vh] flex items-center overflow-hidden bg-slate-900">
      {/* Background with Overlay - Focusing on a Dog */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534361960057-19889db9621e?q=80&w=2070&auto=format&fit=crop"
          alt="Happy Dog Hero"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/40 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 z-10">
        <div className="max-w-2xl text-white">
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-emerald-400 uppercase bg-emerald-400/10 border border-emerald-400/20 rounded-full">
            Milano - Mondo Gatto & SOS Cani
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Il tuo nuovo <br />
            <span className="text-emerald-400 italic">migliore amico.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
            Siamo un'associazione dedicata al recupero e all'adozione di cani in difficoltà. 
            Il nostro rifugio a Milano è il punto di partenza per la loro nuova vita insieme a te.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#adopt"
              className="px-8 py-4 bg-emerald-600 text-white rounded-xl font-bold text-lg hover:bg-emerald-700 transition-all text-center flex items-center justify-center gap-2"
            >
              <i className="fas fa-dog"></i> Adotta un Cane
            </a>
            <a
              href="#services"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-xl font-bold text-lg backdrop-blur-sm transition-all text-center"
            >
              Cura & Benessere
            </a>
          </div>
          
          <div className="mt-12 flex items-center gap-6 text-slate-400">
            <div className="flex items-center gap-2">
              <i className="fas fa-check-circle text-emerald-500"></i>
              <span className="text-sm">Recupero Cani Abbandonati</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fas fa-check-circle text-emerald-500"></i>
              <span className="text-sm">Esperti Cinofili</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <i className="fas fa-chevron-down text-white/50 text-2xl"></i>
      </div>
    </div>
  );
};

export default Hero;
