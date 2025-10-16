import React from 'react';
import { useLanguage } from '../LanguageContext';

const LanguageSwitcher: React.FC = () => {
    const { language, setLanguage } = useLanguage();

    return (
        <div className="flex items-center gap-1 p-1 bg-slate-200 dark:bg-slate-700 rounded-full">
            <button
                onClick={() => setLanguage('pl')}
                className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors ${
                    language === 'pl' ? 'bg-white dark:bg-slate-800 text-emerald-600 shadow-sm' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-300/50 dark:hover:bg-slate-600/50'
                }`}
                aria-pressed={language === 'pl'}
            >
                PL
            </button>
            <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors ${
                    language === 'en' ? 'bg-white dark:bg-slate-800 text-emerald-600 shadow-sm' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-300/50 dark:hover:bg-slate-600/50'
                }`}
                aria-pressed={language === 'en'}
            >
                EN
            </button>
            <button
                onClick={() => setLanguage('es')}
                className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors ${
                    language === 'es' ? 'bg-white dark:bg-slate-800 text-emerald-600 shadow-sm' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-300/50 dark:hover:bg-slate-600/50'
                }`}
                aria-pressed={language === 'es'}
            >
                ES
            </button>
        </div>
    );
};

export default LanguageSwitcher;