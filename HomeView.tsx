
import React from 'react';
import { DacEntry, ViewMode } from '../types';

interface HomeViewProps {
  entries: DacEntry[];
  onNavigate: (view: ViewMode) => void;
  onEdit: (entry: DacEntry) => void;
  onDelete: (quesito: number) => void;
  onExit: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ entries, onNavigate, onEdit, onDelete, onExit }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-4 mb-8">
        <button 
          onClick={() => onNavigate(ViewMode.INSERT)}
          className="bg-yellow-500 text-black px-4 py-2 font-bold hover:bg-yellow-400 transition-colors uppercase"
        >
          Inserimento Dati
        </button>
        <button 
          onClick={() => onNavigate(ViewMode.SEARCH)}
          className="bg-yellow-500 text-black px-4 py-2 font-bold hover:bg-yellow-400 transition-colors uppercase"
        >
          Ricerca Risposta
        </button>
        <button 
          onClick={onExit}
          className="bg-red-700 text-white px-4 py-2 font-bold hover:bg-red-600 transition-colors uppercase ml-auto"
        >
          Chiudi Applicazione
        </button>
      </div>

      <div className="border border-green-500 p-4">
        <h2 className="text-xl font-bold mb-4 text-[#00008B] border-b border-green-900 pb-2 uppercase tracking-tight">
          Visualizzazione Dati File: DACANSWER
        </h2>
        {entries.length === 0 ? (
          <div className="py-8 text-center border border-dashed border-green-900 bg-green-950/10">
            <p className="italic opacity-75">Nessun dato presente nel file DACANSWER.</p>
            <p className="text-xs mt-2">Usa il pulsante "Inserimento Dati" per popolare il database.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-green-900 text-green-700 text-xs uppercase tracking-widest">
                  <th className="py-2 px-4 w-1/4">N.ro Quesito</th>
                  <th className="py-2 px-4">Risposta</th>
                  <th className="py-2 px-4 text-right">Azioni</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr key={entry.quesito} className="border-b border-green-900/50 hover:bg-green-950/30 transition-colors">
                    <td className="py-3 px-4 font-bold text-lg">{entry.quesito}</td>
                    <td className="py-3 px-4">
                      <div className="max-w-xs md:max-w-md truncate" title={entry.risposta}>
                        {entry.risposta}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button 
                        onClick={() => onEdit(entry)}
                        className="text-yellow-500 hover:text-yellow-300 text-sm font-bold"
                      >
                        [VARIAZIONE]
                      </button>
                      <button 
                        onClick={() => onDelete(entry.quesito)}
                        className="text-red-500 hover:text-red-400 text-sm font-bold"
                      >
                        [CANCELLA]
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-4 text-right text-[10px] text-green-800 uppercase">
              Totale record caricati: {entries.length}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
