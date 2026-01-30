
import React from 'react';
import { COMPANY_DATA } from '../constants';

const Donate: React.FC = () => {
  return (
    <div className="bg-emerald-900 rounded-[3rem] p-8 md:p-16 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-emerald-800 rounded-full opacity-50 blur-3xl"></div>
      
      <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-center">
        <div className="lg:w-1/2">
          <div className="mb-8 hidden lg:block">
             <img 
               src="https://images.unsplash.com/photo-1518717758536-85ae29035b6d?q=80&w=800&auto=format&fit=crop" 
               alt="Happy Dog Donation" 
               className="w-full h-72 object-cover rounded-3xl shadow-2xl border-4 border-emerald-800/50"
             />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Sostieni i cani di Mondo Gatto.</h2>
          <p className="text-emerald-100 text-lg mb-10 leading-relaxed">
            Ogni donazione ci permette di garantire pappe di qualità, cure mediche d'emergenza e percorsi di educazione per i cani più sfortunati di Milano. Il tuo contributo cambia il loro destino.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-emerald-700/50 p-3 rounded-xl"><i className="fas fa-paw"></i></div>
              <div>
                <h4 className="font-bold text-xl">Dona il 5x1000</h4>
                <p className="text-emerald-200 text-sm">Codice Fiscale: <span className="font-mono text-white bg-emerald-800 px-2 py-0.5 rounded">{COMPANY_DATA.cf}</span></p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-emerald-700/50 p-3 rounded-xl"><i className="fas fa-bowl-food"></i></div>
              <div>
                <h4 className="font-bold text-xl">Sostegno Alimentare</h4>
                <p className="text-emerald-200 text-sm">Contribuirai all'acquisto di crocchette ipoallergeniche per i cani anziani.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="lg:w-1/2 w-full">
          <div className="bg-white text-slate-800 p-8 rounded-3xl shadow-2xl border border-white">
            <div className="flex justify-center mb-6">
               <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                 <i className="fas fa-dog text-3xl"></i>
               </div>
            </div>
            <h3 className="text-2xl font-bold mb-6 text-center text-emerald-900">Dona per un Cane</h3>
            <div className="grid grid-cols-3 gap-3 mb-8">
              {['15€', '30€', '60€', '120€', '300€', 'Altro'].map(amount => (
                <button key={amount} className="py-3 border-2 border-slate-100 rounded-xl font-bold hover:border-emerald-500 hover:text-emerald-600 transition-all text-slate-600">
                  {amount}
                </button>
              ))}
            </div>
            <button className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 mb-4 flex items-center justify-center gap-2">
              <i className="fab fa-paypal"></i> Dona con PayPal
            </button>
            <p className="text-center text-xs text-slate-400">
              {COMPANY_DATA.name} è un'APS. Le donazioni sono detucibili.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donate;
