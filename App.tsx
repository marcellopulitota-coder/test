
import React, { useState, useEffect, useCallback } from 'react';
import { DacEntry, ViewMode } from './types';
import { HomeView } from './components/HomeView';
import { EntryForm } from './components/EntryForm';
import { SearchView } from './components/SearchView';
import { ResultView } from './components/ResultView';

const STORAGE_KEY = 'DACANSWER';

const App: React.FC = () => {
  const [data, setData] = useState<DacEntry[]>([]);
  const [currentView, setCurrentView] = useState<ViewMode>(ViewMode.HOME);
  const [editingEntry, setEditingEntry] = useState<DacEntry | null>(null);
  const [searchResult, setSearchResult] = useState<DacEntry | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load data from "file" (localStorage) automatically on startup
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    // Simulate reading from a file with a small delay for visual feedback
    const timer = setTimeout(() => {
      if (savedData) {
        try {
          setData(JSON.parse(savedData));
        } catch (e) {
          console.error("Errore nel caricamento dei dati DACANSWER", e);
        }
      }
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  // Save data to "file" (localStorage)
  const persistData = (newData: DacEntry[]) => {
    setData(newData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
  };

  // Function to download the data as a physical file named "DACANSWER"
  const downloadDatabaseFile = useCallback(() => {
    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'DACANSWER'; // Physical file name in the Downloads folder
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [data]);

  const handleInsert = (entry: DacEntry) => {
    const exists = data.find(d => d.quesito === entry.quesito);
    if (exists) {
      alert(`Errore: Il quesito n. ${entry.quesito} esiste già.`);
      return;
    }
    const newData = [...data, entry].sort((a, b) => a.quesito - b.quesito);
    persistData(newData);
    setCurrentView(ViewMode.HOME);
  };

  const handleUpdate = (entry: DacEntry) => {
    const newData = data.map(d => d.quesito === entry.quesito ? entry : d);
    persistData(newData);
    setEditingEntry(null);
    setCurrentView(ViewMode.HOME);
  };

  const handleDelete = (quesito: number) => {
    if (window.confirm(`Sei sicuro di voler cancellare il quesito n. ${quesito}?`)) {
      const newData = data.filter(d => d.quesito !== quesito);
      persistData(newData);
    }
  };

  const handleSearch = (quesito: number) => {
    const found = data.find(d => d.quesito === quesito);
    if (found) {
      setSearchResult(found);
      setCurrentView(ViewMode.RESULT);
    } else {
      alert(`Nessun risultato trovato per il quesito n. ${quesito}`);
    }
  };

  const handleExit = () => {
    downloadDatabaseFile();
    setCurrentView(ViewMode.EXIT);
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black text-green-500 font-mono">
        <div className="animate-pulse text-xl">CARICAMENTO FILE DACANSWER IN CORSO...</div>
        <div className="mt-4 w-48 h-1 bg-green-900 overflow-hidden">
          <div className="w-full h-full bg-green-500 animate-[loading_1s_ease-in-out_infinite]"></div>
        </div>
        <style>{`
          @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
        `}</style>
      </div>
    );
  }

  if (currentView === ViewMode.EXIT) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black text-green-500">
        <h1 className="text-4xl mb-2 text-white font-bold">Sessione Chiusa</h1>
        <p className="mb-8 text-green-700 uppercase text-sm tracking-widest">Il file DACANSWER è stato salvato nella cartella Download</p>
        <button 
          onClick={() => setCurrentView(ViewMode.HOME)}
          className="bg-yellow-500 text-black px-6 py-2 font-bold hover:bg-yellow-400 shadow-[0_4px_0_rgb(161,98,7)] active:translate-y-1 active:shadow-none transition-all"
        >
          RIAPRI APPLICAZIONE
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-green-500 p-4 md:p-8">
      <header className="mb-8 border-b border-green-900 pb-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold uppercase tracking-widest text-white">
          Gestione Database DACANSWER
        </h1>
        <div className="text-xs text-green-700 bg-green-950 px-2 py-1 border border-green-900">
          FILE: DACANSWER.DB | STATUS: ONLINE
        </div>
      </header>

      <main className="max-w-4xl mx-auto">
        {currentView === ViewMode.HOME && (
          <HomeView 
            entries={data} 
            onNavigate={(view) => setCurrentView(view)} 
            onEdit={(entry) => {
              setEditingEntry(entry);
              setCurrentView(ViewMode.EDIT);
            }}
            onDelete={handleDelete}
            onExit={handleExit}
          />
        )}

        {(currentView === ViewMode.INSERT || currentView === ViewMode.EDIT) && (
          <EntryForm 
            mode={currentView === ViewMode.INSERT ? 'insert' : 'edit'}
            initialData={editingEntry}
            onSubmit={currentView === ViewMode.INSERT ? handleInsert : handleUpdate}
            onCancel={() => {
              setEditingEntry(null);
              setCurrentView(ViewMode.HOME);
            }}
          />
        )}

        {currentView === ViewMode.SEARCH && (
          <SearchView 
            onSearch={handleSearch} 
            onCancel={() => setCurrentView(ViewMode.HOME)} 
          />
        )}

        {currentView === ViewMode.RESULT && searchResult && (
          <ResultView 
            entry={searchResult} 
            onNewSearch={() => setCurrentView(ViewMode.SEARCH)}
            onExit={handleExit}
            onHome={() => setCurrentView(ViewMode.HOME)}
          />
        )}
      </main>

      <footer className="mt-12 text-xs opacity-50 text-center border-t border-green-900 pt-4">
        &copy; {new Date().getFullYear()} - DACANSWER Data System v1.1.0
      </footer>
    </div>
  );
};

export default App;
