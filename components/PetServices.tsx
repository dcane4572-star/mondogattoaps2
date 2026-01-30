
import React from 'react';

const services = [
  {
    title: 'Visite Veterinarie',
    description: 'Controlli specialistici, vaccinazioni e microchippatura per cani e gatti. La salute dei nostri ospiti è la priorità.',
    icon: 'fa-stethoscope',
    color: 'bg-blue-50 text-blue-600'
  },
  {
    title: 'Toelettatura & Cura',
    description: 'Servizi di igiene completi, bagni antiparassitari e taglio professionale per tutte le razze.',
    icon: 'fa-soap',
    color: 'bg-emerald-50 text-emerald-600'
  },
  {
    title: 'Educazione Cinofila',
    description: 'Esperti comportamentalisti pronti ad aiutarti nell\'educazione del tuo cane e nel rafforzare il vostro legame.',
    icon: 'fa-dog',
    color: 'bg-amber-50 text-amber-600'
  },
  {
    title: 'Pensione & Dog Sitting',
    description: 'Un rifugio sicuro e spazioso a Milano dove il tuo amico potrà giocare e socializzare durante la tua assenza.',
    icon: 'fa-shield-dog',
    color: 'bg-purple-50 text-purple-600'
  }
];

const PetServices: React.FC = () => {
  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-slate-800 mb-4">Servizi Professionali di Cura</h2>
        <div className="w-20 h-1.5 bg-emerald-500 rounded-full mx-auto mb-6"></div>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg">
          Mondo Gatto APS offre supporto a 360 gradi per la vita del tuo animale domestico, con una specializzazione particolare nella riabilitazione dei cani.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <div 
            key={index} 
            className="group p-8 bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
          >
            <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
              <i className={`fas ${service.icon} text-2xl`}></i>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">{service.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              {service.description}
            </p>
            <a 
              href="#contact" 
              className="inline-flex items-center text-sm font-bold text-emerald-600 hover:text-emerald-700 gap-2"
            >
              Scopri di più <i className="fas fa-arrow-right text-xs"></i>
            </a>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-slate-900 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-8 border border-slate-800 shadow-2xl">
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex w-20 h-20 bg-emerald-600 rounded-2xl items-center justify-center text-white shadow-lg shadow-emerald-900/20">
            <i className="fas fa-bone text-3xl"></i>
          </div>
          <div className="text-white">
            <h4 className="text-2xl font-bold mb-1">Focus Cani: Recupero Comportamentale</h4>
            <p className="text-slate-400">Collaboriamo con i migliori istruttori ENCI per aiutare cani con traumi o difficoltà sociali.</p>
          </div>
        </div>
        <button className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all whitespace-nowrap shadow-lg shadow-emerald-500/20">
          Prenota Consulenza
        </button>
      </div>
    </div>
  );
};

export default PetServices;
