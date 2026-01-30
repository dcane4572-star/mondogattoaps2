
import React, { useState } from 'react';
import { MOCK_ANIMALS } from '../constants';
import AnimalCard from './AnimalCard';

const AdoptionGallery: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'cat' | 'dog'>('dog');

  const filteredAnimals = MOCK_ANIMALS.filter(
    (animal) => filter === 'all' || animal.species === filter
  );

  return (
    <div>
      <div className="flex justify-center gap-4 mb-10">
        <button
          onClick={() => setFilter('dog')}
          className={`px-6 py-2 rounded-full font-semibold transition-all ${
            filter === 'dog'
              ? 'bg-emerald-600 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Cani
        </button>
        <button
          onClick={() => setFilter('cat')}
          className={`px-6 py-2 rounded-full font-semibold transition-all ${
            filter === 'cat'
              ? 'bg-emerald-600 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Gatti
        </button>
        <button
          onClick={() => setFilter('all')}
          className={`px-6 py-2 rounded-full font-semibold transition-all ${
            filter === 'all'
              ? 'bg-emerald-600 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Tutti
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredAnimals.map((animal) => (
          <AnimalCard key={animal.id} animal={animal} />
        ))}
      </div>
    </div>
  );
};

export default AdoptionGallery;
