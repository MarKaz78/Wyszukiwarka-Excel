import React from 'react';
import { ExcelRow } from '../types';
import { XIcon } from './Icons';

interface DetailsModalProps {
  row: ExcelRow | null;
  onClose: () => void;
  searchTerm?: string;
}

// Helper component to highlight search matches
const Highlight: React.FC<{ text: string; highlight: string }> = React.memo(({ text, highlight }) => {
  if (!highlight.trim()) {
    return <>{text}</>;
  }
  // Escape special characters in the highlight string for regex
  const escapedHighlight = highlight.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
  const regex = new RegExp(`(${escapedHighlight})`, 'gi');
  const parts = String(text).split(regex);
  
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === highlight.toLowerCase() ? (
          <mark key={i} className="bg-emerald-200 dark:bg-emerald-800 text-slate-900 dark:text-slate-100 rounded p-0 m-0">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </>
  );
});

const DetailsModal: React.FC<DetailsModalProps> = ({ row, onClose, searchTerm = '' }) => {
  if (!row) {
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
      aria-labelledby="modal-title"
    >
      <div 
        className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl transform transition-all duration-300 ease-out animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700">
          <h3 id="modal-title" className="text-xl font-semibold text-slate-900 dark:text-white">
            Szczegóły wiersza
          </h3>
          <button 
            onClick={onClose} 
            className="text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600 hover:text-slate-900 dark:hover:text-white rounded-lg text-sm p-1.5 ml-auto inline-flex items-center transition-colors"
            aria-label="Zamknij"
          >
            <XIcon className="w-5 h-5" />
            <span className="sr-only">Zamknij modal</span>
          </button>
        </div>
        
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <dl className="-my-3 divide-y divide-slate-200 dark:divide-slate-700">
            {Object.entries(row).map(([key, value]) => (
              <div key={key} className="py-3 grid grid-cols-1 sm:grid-cols-3 sm:gap-4">
                <dt className="text-sm font-medium text-slate-500 dark:text-slate-400 break-words">{key}</dt>
                <dd className="mt-1 text-sm text-slate-900 dark:text-slate-100 sm:mt-0 sm:col-span-2 break-words">
                  <Highlight text={String(value)} highlight={searchTerm} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex items-center justify-end p-4 border-t border-slate-200 dark:border-slate-700 rounded-b-xl">
          <button 
            onClick={onClose}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-5 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 dark:focus:ring-offset-slate-800"
          >
            Zamknij
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailsModal;