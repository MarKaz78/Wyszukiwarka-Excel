import React from 'react';
import { XIcon, FileSpreadsheetIcon } from './Icons';
import { useLanguage } from '../LanguageContext';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const APP_VERSION = "1.3.0";

const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();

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
                    {t('aboutApp')}
                </h3>
            </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600 hover:text-slate-900 dark:hover:text-white rounded-lg text-sm p-1.5 ml-auto inline-flex items-center transition-colors"
            aria-label={t('close')}
          >
            <XIcon className="w-5 h-5" />
            <span className="sr-only">{t('closeModal')}</span>
          </button>
        </div>

        <div className="p-6 space-y-6 text-slate-600 dark:text-slate-300 max-h-[70vh] overflow-y-auto">
            <p className="text-base" dangerouslySetInnerHTML={{ __html: t('intro') }} />

            <div>
                <h4 className="text-lg font-semibold mb-2 text-slate-800 dark:text-slate-100">{t('howItWorks')}</h4>
                <ol className="list-decimal list-inside space-y-2">
                    <li dangerouslySetInnerHTML={{ __html: t('step1') }} />
                    <li dangerouslySetInnerHTML={{ __html: t('step2') }} />
                    <li dangerouslySetInnerHTML={{ __html: t('step3') }} />
                </ol>
            </div>

            <div>
                <h4 className="text-lg font-semibold mb-2 text-slate-800 dark:text-slate-100">{t('changelog')}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">{t('version')}: {APP_VERSION}</p>
                <div className="text-sm" dangerouslySetInnerHTML={{ __html: t('changelogContent') }} />
            </div>

             <div>
                <h4 className="text-lg font-semibold mb-2 text-slate-800 dark:text-slate-100">{t('privacy')}</h4>
                <p dangerouslySetInnerHTML={{ __html: t('privacyText') }} />
            </div>
        </div>

        <div className="flex items-center justify-end p-4 border-t border-slate-200 dark:border-slate-700 rounded-b-xl">
          <button
            onClick={onClose}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-5 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 dark:focus:ring-offset-slate-800"
          >
            {t('gotIt')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;