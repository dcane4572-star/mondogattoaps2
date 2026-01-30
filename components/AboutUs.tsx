
import React from 'react';
import { COMPANY_DATA } from '../constants';

const AboutUs: React.FC = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
      <div className="lg:w-1/2 order-2 lg:order-1">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=800&auto=format&fit=crop"
            alt="Dog rescue team"
            className="rounded-3xl shadow-2xl w-full h-[600px] object-cover"
          />
          <div className="absolute -bottom-8 -right-8 bg-emerald-600 text-white p-8 rounded-2xl hidden md:block shadow-xl">
            <p className="text-4xl font-bold">500+</p>
            <p className="text-sm font-medium uppercase tracking-widest opacity-80">Cani Salvati</p>
          </div>
        </div>
      </div>
      
      <div className="lg:w-1/2 order-1 lg:order-2">
        <h2 className="text-4xl font-bold text-slate-800 mb-6">Specialisti nel Benessere del Cane</h2>
        <div className="w-20 h-1.5 bg-emerald-500 rounded-full mb-8"></div>
        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
          <strong>{COMPANY_DATA.name}</strong> opera a Milano con una missione chiara: dare dignità e una famiglia a ogni cane che incrocia il nostro cammino. 
        </p>
        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
          Siamo nati come rifugio felino, ma negli ultimi anni abbiamo ampliato i nostri servizi per rispondere all'emergenza degli abbandoni canini. Oggi siamo un centro d'eccellenza per la riabilitazione comportamentale e l'educazione cinofila.
        </p>
        
        <div className="grid grid-cols-2 gap-8">
          <div>
            <div className="text-emerald-600 mb-2"><i className="fas fa-bone text-3xl"></i></div>
            <h4 className="font-bold text-slate-800 mb-1">Dieta Bilanciata</h4>
            <p className="text-sm text-slate-500">Nutrizione specifica per ogni taglia e necessità.</p>
          </div>
          <div>
            <div className="text-emerald-600 mb-2"><i className="fas fa-running text-3xl"></i></div>
            <h4 className="font-bold text-slate-800 mb-1">Aree Sgambamento</h4>
            <p className="text-sm text-slate-500">Ampi spazi verdi per l'esercizio quotidiano.</p>
          </div>
          <div>
            <div className="text-emerald-600 mb-2"><i className="fas fa-shield-dog text-3xl"></i></div>
            <h4 className="font-bold text-slate-800 mb-1">Sicurezza</h4>
            <p className="text-sm text-slate-500">Monitoraggio e cure veterinarie costanti.</p>
          </div>
          <div>
            <div className="text-emerald-600 mb-2"><i className="fas fa-certificate text-3xl"></i></div>
            <h4 className="font-bold text-slate-800 mb-1">Educatori ENCI</h4>
            <p className="text-sm text-slate-500">Istruttori certificati per il recupero difficile.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
