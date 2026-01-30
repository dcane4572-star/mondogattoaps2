
import React from 'react';
import { COMPANY_DATA } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
      <div>
        <h2 className="text-4xl font-bold text-slate-800 mb-6">Contattaci</h2>
        <p className="text-slate-600 mb-10 text-lg">
          Hai domande su un'adozione? Vuoi diventare volontario o semplicemente venirci a trovare? Siamo qui per te.
        </p>
        
        <div className="space-y-8">
          <div className="flex gap-6">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0">
              <i className="fas fa-map-marker-alt text-xl"></i>
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-lg">Indirizzo</h4>
              <p className="text-slate-500 leading-relaxed">{COMPANY_DATA.address}</p>
            </div>
          </div>
          
          <div className="flex gap-6">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0">
              <i className="fas fa-envelope text-xl"></i>
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-lg">Email</h4>
              <p className="text-slate-500">{COMPANY_DATA.email}</p>
            </div>
          </div>
          
          <div className="flex gap-6">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0">
              <i className="fas fa-phone-alt text-xl"></i>
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-lg">Telefono</h4>
              <p className="text-slate-500">{COMPANY_DATA.phone}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 h-64 rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 border border-slate-200">
           {/* Placeholder for Map */}
           <div className="w-full h-full bg-slate-200 flex items-center justify-center text-slate-400">
             <div className="text-center">
               <i className="fas fa-map-marked-alt text-4xl mb-2"></i>
               <p className="text-sm font-medium">Mappa di Milano (Via Adelaide Bono Cairoli)</p>
             </div>
           </div>
        </div>
      </div>
      
      <div className="bg-slate-50 p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <h3 className="text-2xl font-bold text-slate-800 mb-8 text-center">Inviaci un messaggio</h3>
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Nome</label>
              <input type="text" className="w-full px-5 py-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 transition-all outline-none" placeholder="Il tuo nome" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
              <input type="email" className="w-full px-5 py-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 transition-all outline-none" placeholder="tua@email.com" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Oggetto</label>
            <select className="w-full px-5 py-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 transition-all outline-none">
              <option>Richiesta Adozione</option>
              <option>Diventa Volontario</option>
              <option>Donazioni</option>
              <option>Altro</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Messaggio</label>
            <textarea rows={4} className="w-full px-5 py-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 transition-all outline-none" placeholder="Come possiamo aiutarti?"></textarea>
          </div>
          <button className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
            Invia Messaggio
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
