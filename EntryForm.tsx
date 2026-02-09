
import React, { useState, useEffect } from 'react';
import { DacEntry } from '../types';

interface EntryFormProps {
  mode: 'insert' | 'edit';
  initialData: DacEntry | null;
  onSubmit: (entry: DacEntry) => void;
  onCancel: () => void;
}

export const EntryForm: React.FC<EntryFormProps> = ({ mode, initialData, onSubmit, onCancel }) => {
  const [quesito, setQuesito] = useState<string>('');
  const [risposta, setRisposta] = useState<string>('');

  useEffect(() => {
    if (initialData) {
      setQuesito(initialData.quesito.toString());
      setRisposta(initialData.risposta);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const qNum = parseInt(quesito);
    if (isNaN(qNum)) {
      alert("Il numero quesito deve essere numerico.");
      return;
    }
    if (!risposta.trim()) {
      alert("La risposta non può essere vuota.");
      return;
    }
    onSubmit({ quesito: qNum, risposta });
  };

  return (
    <div className="max-w-xl mx-auto border-2 border-green-500 p-6 shadow-[0_0_15px_rgba(34,197,94,0.3)]">
      <h2 className="text-2xl font-bold mb-6 text-[#00008B] uppercase">
        {mode === 'insert' ? 'Inserimento Dati' : 'Variazione Dati'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm mb-2 uppercase">N.ro Quesito (Campo Numerico)</label>
          <input 
            type="number"
            value={quesito}
            onChange={(e) => setQuesito(e.target.value)}
            disabled={mode === 'edit'}
            className="w-full bg-black border border-green-500 p-2 text-green-500 focus:outline-none focus:ring-1 focus:ring-yellow-500 disabled:opacity-50"
            required
          />
        </div>

        <div>
          <label className="block text-sm mb-2 uppercase">Risposta (Campo Alfanumerico)</label>
          <textarea 
            value={risposta}
            onChange={(e) => setRisposta(e.target.value)}
            className="w-full bg-black border border-green-500 p-2 text-green-500 h-32 focus:outline-none focus:ring-1 focus:ring-yellow-500"
            required
          />
        </div>

        <div className="flex gap-4 pt-4">
          <button 
            type="submit"
            className="flex-1 bg-yellow-500 text-black px-6 py-2 font-bold hover:bg-yellow-400 transition-colors"
          >
            {mode === 'insert' ? 'SALVA' : 'AGGIORNA'}
          </button>
          <button 
            type="button"
            onClick={onCancel}
            className="flex-1 border border-green-500 text-green-500 px-6 py-2 font-bold hover:bg-green-950 transition-colors"
          >
            ANNULLA
          </button>
        </div>
      </form>
    </div>
  );
};
