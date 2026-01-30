
import React from 'react';
import { COMPANY_DATA } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <a href="#home" className="flex items-center space-x-2">
              <div className="bg-emerald-600 text-white p-2 rounded-lg">
                <i className="fas fa-paw text-xl"></i>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">Mondo Gatto <span className="text-emerald-500">APS</span></span>
            </a>
            <p className="text-sm leading-relaxed text-slate-500">
              Associazione di Promozione Sociale dedicata al benessere animale e alla sensibilizzazione contro l'abbandono.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded-lg hover:bg-emerald-600 hover:text-white transition-all"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded-lg hover:bg-emerald-600 hover:text-white transition-all"><i className="fab fa-instagram"></i></a>
              <a href="#" className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded-lg hover:bg-emerald-600 hover:text-white transition-all"><i className="fab fa-twitter"></i></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Link Rapidi</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#adopt" className="hover:text-emerald-400 transition-colors">Adozioni</a></li>
              <li><a href="#assistant" className="hover:text-emerald-400 transition-colors">Assistente AI</a></li>
              <li><a href="#donate" className="hover:text-emerald-400 transition-colors">Sostienici</a></li>
              <li><a href="#contact" className="hover:text-emerald-400 transition-colors">Contatti</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contatti</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <i className="fas fa-map-marker-alt text-emerald-500 mt-1"></i>
                <span>{COMPANY_DATA.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <i className="fas fa-envelope text-emerald-500"></i>
                <span>{COMPANY_DATA.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <i className="fas fa-phone-alt text-emerald-500"></i>
                <span>{COMPANY_DATA.phone}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Iscriviti alla Newsletter</h4>
            <p className="text-sm text-slate-500 mb-4">Ricevi storie a lieto fine e aggiornamenti sul rifugio.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="bg-slate-900 border-none rounded-lg px-4 py-2 flex-grow text-sm focus:ring-1 focus:ring-emerald-500" />
              <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-all"><i className="fas fa-paper-plane"></i></button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[10px] text-slate-600 text-center md:text-left">
            <p className="mb-1 font-bold uppercase tracking-widest text-slate-500">{COMPANY_DATA.name}</p>
            <p>P.IVA: {COMPANY_DATA.piva} | C.F.: {COMPANY_DATA.cf} | REA: {COMPANY_DATA.rea}</p>
            <p>© {new Date().getFullYear()} Tutti i diritti riservati.</p>
          </div>
          <div className="flex gap-6 text-[10px] uppercase font-bold tracking-widest">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Cookie Policy</a>
            <a href="#" className="hover:text-white">Termini e Condizioni</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
