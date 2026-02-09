
import React, { useState } from 'react';

interface SearchViewProps {
  onSearch: (quesito: number) => void;
  onCancel: () => void;
}

export const SearchView: React.FC<SearchViewProps> = ({ onSearch, onCancel }) => {
  const [quesito, setQuesito] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const qNum = parseInt(quesito);
    if (isNaN(qNum)) {
      alert("Inserire un numero valido.");
      return;
    }
    onSearch(qNum);
  };

  return (
    <div className="max-w-md mx-auto border border-green-500 p-8 text-center bg-[#050505]">
      <h2 className="text-2xl font-bold mb-8 text-[#00008B] uppercase">Ricerca Risposta</h2>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <label className="block text-lg mb-4 uppercase">Inserire Numero Quesito</label>
          <input 
            type="number"
            autoFocus
            value={quesito}
            onChange={(e) => setQuesito(e.target.value)}
            className="w-full bg-black border-2 border-green-500 p-4 text-2xl text-center text-green-500 focus:outline-none focus:border-yellow-500"
            placeholder="000"
            required
          />
        </div>

        <div className="flex flex-col gap-4">
          <button 
            type="submit"
            className="w-full bg-yellow-500 text-black px-6 py-4 text-xl font-bold hover:bg-yellow-400 transition-colors shadow-[0_5px_0_rgb(161,98,7)] active:translate-y-1 active:shadow-none"
          >
            ESEGUI RICERCA
          </button>
          <button 
            type="button"
            onClick={onCancel}
            className="w-full text-green-700 hover:text-green-400 font-bold py-2"
          >
            INDIETRO
          </button>
        </div>
      </form>
    </div>
  );
};
