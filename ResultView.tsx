
import React from 'react';
import { DacEntry } from '../types';

interface ResultViewProps {
  entry: DacEntry;
  onNewSearch: () => void;
  onExit: () => void;
  onHome: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({ entry, onNewSearch, onExit, onHome }) => {
  return (
    <div className="max-w-2xl mx-auto animate-in fade-in zoom-in duration-300">
      <h2 className="text-3xl font-bold mb-8 text-[#00008B] text-center border-b-4 border-double border-green-900 pb-4">
        INFORMAZIONI RISPOSTA
      </h2>

      <div className="bg-green-950/20 border-2 border-green-500 p-8 mb-10 min-h-[300px] flex flex-col shadow-[0_0_30px_rgba(34,197,94,0.1)]">
        <div className="flex items-center mb-6">
          <span className="text-lg opacity-60 mr-4">N.RO QUESITO:</span>
          <span className="text-4xl font-black text-yellow-500 underline underline-offset-8">
            {entry.quesito}
          </span>
        </div>

        <div className="flex-1 bg-black/50 border border-green-800 p-6">
          <span className="block text-sm opacity-60 mb-4 tracking-widest uppercase">Testo della Risposta:</span>
          <p className="text-2xl leading-relaxed whitespace-pre-wrap">
            {entry.risposta}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button 
          onClick={onNewSearch}
          className="bg-yellow-500 text-black px-6 py-4 text-lg font-bold hover:bg-yellow-400 transition-all uppercase flex items-center justify-center gap-2 group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          Ricerca Altra Risposta
        </button>
        <button 
          onClick={onExit}
          className="bg-red-700 text-white px-6 py-4 text-lg font-bold hover:bg-red-600 transition-all uppercase"
        >
          Chiudi Applicazione
        </button>
        <button 
          onClick={onHome}
          className="sm:col-span-2 text-green-500/50 hover:text-green-500 transition-colors uppercase text-sm mt-4"
        >
          Torna al Menu Principale
        </button>
      </div>
    </div>
  );
};
