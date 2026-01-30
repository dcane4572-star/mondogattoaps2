
import React from 'react';
import { Animal } from '../types';

interface AnimalCardProps {
  animal: Animal;
}

const AnimalCard: React.FC<AnimalCardProps> = ({ animal }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="relative h-64 overflow-hidden">
        <img
          src={animal.imageUrl}
          alt={animal.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4">
          <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-emerald-700 uppercase tracking-wider">
            {animal.age}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <span className={`text-xs px-2 py-0.5 rounded-md font-bold uppercase ${
            animal.species === 'cat' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
          }`}>
            {animal.species === 'cat' ? 'Gatto' : 'Cane'}
          </span>
          <span className="text-slate-400 text-xs">•</span>
          <span className="text-slate-500 text-xs font-medium">{animal.breed}</span>
        </div>
        
        <h3 className="text-2xl font-bold text-slate-800 mb-2">{animal.name}</h3>
        <p className="text-slate-600 text-sm mb-4 line-clamp-2">
          {animal.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {animal.tags.map(tag => (
            <span key={tag} className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded-full font-semibold">
              {tag}
            </span>
          ))}
        </div>
        
        <button className="w-full py-3 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl font-bold hover:bg-emerald-600 hover:text-white transition-all">
          Incontra {animal.name}
        </button>
      </div>
    </div>
  );
};

export default AnimalCard;
