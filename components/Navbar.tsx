
import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Adotta', href: '#adopt' },
    { name: 'Servizi', href: '#services' },
    { name: 'Assistente AI', href: '#assistant' },
    { name: 'Chi Siamo', href: '#about' },
    { name: 'Dona', href: '#donate' },
    { name: 'Contatti', href: '#contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <a href="#home" className="flex items-center space-x-2">
              <div className="bg-emerald-600 text-white p-2 rounded-lg">
                <i className="fas fa-paw text-xl"></i>
              </div>
              <span className="text-xl font-bold text-emerald-900 tracking-tight">Mondo Gatto <span className="text-emerald-600">APS</span></span>
            </a>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-600 hover:text-emerald-600 font-medium transition-colors text-sm lg:text-base"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#donate"
              className="bg-emerald-600 text-white px-5 py-2.5 rounded-full font-semibold hover:bg-emerald-700 transition-all shadow-md shadow-emerald-200 text-sm"
            >
              Aiutaci
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-emerald-600 focus:outline-none"
            >
              <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#donate"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-3 text-base font-bold text-white bg-emerald-600 rounded-lg text-center"
          >
            Dona Ora
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
