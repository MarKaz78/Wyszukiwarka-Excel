import React, { useState, useMemo, useEffect } from 'react';
import { ExcelRow } from '../types';
import { XIcon, CopyIcon, CheckIcon, SettingsIcon } from './Icons';
import { useLanguage } from '../LanguageContext';

interface DetailsModalProps {
  row: ExcelRow | null;
  onClose: () => void;
  searchTerm?: string;
  headers: string[];
  identifierColumns: string[];
  onIdentifierColumnsChange: (columns: string[]) => void;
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

const DetailsModal: React.FC<DetailsModalProps> = ({ row, onClose, searchTerm = '', headers, identifierColumns, onIdentifierColumnsChange }) => {
  const { t } = useLanguage();
  const [separator, setSeparator] = useState(' / ');
  const [isCopied, setIsCopied] = useState(false);
  const [isCustomizing, setIsCustomizing] = useState(false);
  const separators = [' / ', ' - ', '_', ':'];

  // Effect to handle Escape key press
  useEffect(() => {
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

  const compositeCode = useMemo(() => {
    if (!row) return null;

    const parts = identifierColumns
      .map(col => row[col])
      .filter(value => value !== null && value !== undefined && String(value).trim() !== '')
      .map(String);

    if (parts.length > 0) {
      return parts.join(separator);
    }

    // Fallback if no columns are selected or produce no values
    const firstValue = Object.values(row)[0];
    return firstValue ? String(firstValue) : null;
  }, [row, separator, identifierColumns]);


  const handleCopy = () => {
    if (compositeCode) {
        navigator.clipboard.writeText(compositeCode).then(() => {
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000); // Reset after 2 seconds
        }, (err) => {
            console.error('Copy failed:', err);
        });
    }
  };
  
  const handleColumnToggle = (columnName: string) => {
    const newSelection = identifierColumns.includes(columnName)
        ? identifierColumns.filter(c => c !== columnName)
        : [...identifierColumns, columnName];
    onIdentifierColumnsChange(newSelection);
  };


  if (!row) {
    return null;
  }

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
            {t('rowDetails')}
          </h3>
          <button 
            onClick={onClose} 
            className="text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600 hover:text-slate-900 dark:hover:text-white rounded-lg text-sm p-1.5 ml-auto inline-flex items-center transition-colors"
            aria-label={t('close')}
          >
            <XIcon className="w-5 h-5" />
            <span className="sr-only">{t('closeModal')}</span>
          </button>
        </div>
        
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="mb-6 p-4 bg-slate-100 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600">
                <div className="flex justify-between items-start sm:items-center flex-col sm:flex-row gap-2">
                    <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {t('identifier')}
                    </h4>
                     <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 dark:text-slate-400 mr-2">{t('separator')}:</span>
                        {separators.map(sep => (
                            <button
                                key={sep}
                                onClick={(e) => { e.stopPropagation(); setSeparator(sep); }}
                                className={`px-2 py-0.5 text-sm rounded font-mono transition-colors ${
                                    separator === sep 
                                        ? 'bg-emerald-500 text-white shadow-sm' 
                                        : 'bg-slate-200 dark:bg-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-500'
                                }`}
                                aria-label={t('setSeparator', { sep: sep.trim() })}
                            >
                                {sep.trim() === '' ? '/' : sep.trim()}
                            </button>
                        ))}
                        <button onClick={() => setIsCustomizing(!isCustomizing)} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors ml-2" aria-expanded={isCustomizing}>
                            <SettingsIcon className="w-4 h-4" />
                            <span>{t('customizeIdentifier')}</span>
                        </button>
                    </div>
                </div>

                <div className="mt-2 flex items-center justify-between gap-4">
                    <p className="flex-1 text-lg font-bold text-emerald-600 dark:text-emerald-400 break-words">
                        {compositeCode || "..."}
                    </p>
                    <button
                        onClick={handleCopy}
                        disabled={isCopied}
                        className={`flex items-center gap-2 text-sm font-medium py-1.5 px-3 rounded-md transition-all duration-200 ${
                            isCopied
                                ? 'bg-green-500 text-white cursor-default'
                                : 'bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-500'
                        }`}
                        aria-label={t('copyCode')}
                    >
                        {isCopied ? (
                            <>
                                <CheckIcon className="w-4 h-4" />
                                <span>{t('copied')}</span>
                            </>
                        ) : (
                             <>
                                <CopyIcon className="w-4 h-4" />
                                <span>{t('copy')}</span>
                            </>
                        )}
                    </button>
                </div>

                {isCustomizing && (
                    <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-600 animate-fadeInDown">
                        <h5 className="text-sm font-medium text-slate-700 dark:text-slate-200 mb-3">{t('selectIdentifierColumns')}</h5>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-2">
                            {headers.map(header => (
                                <label key={header} className="flex items-center gap-2 p-2 rounded-md bg-white dark:bg-slate-600/50 hover:bg-slate-50 dark:hover:bg-slate-600 cursor-pointer text-sm transition-colors">
                                    <input
                                        type="checkbox"
                                        checked={identifierColumns.includes(header)}
                                        onChange={() => handleColumnToggle(header)}
                                        className="w-4 h-4 rounded text-emerald-600 bg-slate-100 border-slate-300 focus:ring-emerald-500 dark:focus:ring-emerald-600 dark:ring-offset-slate-800 focus:ring-2 dark:bg-slate-700 dark:border-slate-600"
                                    />
                                    <span className="text-slate-800 dark:text-slate-200 truncate" title={header}>{header}</span>
                                </label>
                            ))}
                        </div>
                        {identifierColumns.length === 0 && (
                            <p className="text-xs text-amber-600 dark:text-amber-400 mt-3">{t('noColumnsSelected')}</p>
                        )}
                    </div>
                )}
            </div>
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
            {t('close')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailsModal;