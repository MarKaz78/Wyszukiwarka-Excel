import React from 'react';
import { XIcon, FileSpreadsheetIcon } from './Icons';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) {
    return null;
  }

  // Effect to handle Escape key press
  React.useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);

    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 transition-opacity duration-300 animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
    >
      <div
        className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl transform transition-all duration-300 ease-out animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3">
                <FileSpreadsheetIcon className="w-6 h-6 text-emerald-500" />
                <h3 id="info-modal-title" className="text-xl font-semibold text-slate-900 dark:text-white">
                    O Aplikacji
                </h3>
            </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600 hover:text-slate-900 dark:hover:text-white rounded-lg text-sm p-1.5 ml-auto inline-flex items-center transition-colors"
            aria-label="Zamknij"
          >
            <XIcon className="w-5 h-5" />
            <span className="sr-only">Zamknij modal</span>
          </button>
        </div>

        <div className="p-6 space-y-6 text-slate-600 dark:text-slate-300 max-h-[70vh] overflow-y-auto">
            <p className="text-base">
                <strong className="text-slate-800 dark:text-slate-100">Excel Wyszukiwarka Danych</strong> to proste, ale potężne narzędzie do szybkiego przeszukiwania plików Excel, działające w całości w Twojej przeglądarce.
            </p>

            <div>
                <h4 className="text-lg font-semibold mb-2 text-slate-800 dark:text-slate-100">Jak to działa?</h4>
                <ol className="list-decimal list-inside space-y-2">
                    <li><strong>Wgraj plik:</strong> Przeciągnij i upuść plik Excel (.xlsx, .xls) lub kliknij, aby go wybrać.</li>
                    <li><strong>Przeszukuj:</strong> Wpisz szukaną frazę w pasku wyszukiwania. Możesz przeszukiwać wszystkie kolumny naraz lub wybrać jedną konkretną.</li>
                    <li><strong>Zobacz szczegóły:</strong> Kliknij na dowolny wiersz w tabeli, aby zobaczyć wszystkie jego dane w osobnym oknie.</li>
                </ol>
            </div>

             <div>
                <h4 className="text-lg font-semibold mb-2 text-slate-800 dark:text-slate-100">Prywatność i Bezpieczeństwo</h4>
                <p>
                    Twoje dane są bezpieczne. Plik jest przetwarzany <strong className="text-emerald-600 dark:text-emerald-400">w całości w Twojej przeglądarce</strong> i żadne informacje nie są wysyłane na zewnętrzny serwer.
                </p>
            </div>
        </div>

        <div className="flex items-center justify-end p-4 border-t border-slate-200 dark:border-slate-700 rounded-b-xl">
          <button
            onClick={onClose}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-5 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 dark:focus:ring-offset-slate-800"
          >
            Rozumiem
          </button>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;