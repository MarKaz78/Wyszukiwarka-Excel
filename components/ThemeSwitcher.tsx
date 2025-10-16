import React from 'react';
import { useTheme } from '../ThemeContext';
import { SunIcon, MoonIcon } from './Icons';
import { useLanguage } from '../LanguageContext';

const ThemeSwitcher: React.FC = () => {
    const { theme, setTheme } = useTheme();
    const { t } = useLanguage();

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    return (
        <button
            onClick={toggleTheme}
            className="p-2 text-slate-500 hover:text-emerald-500 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors rounded-full hover:bg-slate-200 dark:hover:bg-slate-700"
            aria-label={theme === 'dark' ? t('switchToLightMode') : t('switchToDarkMode')}
        >
            {theme === 'dark' ? (
                <SunIcon className="w-6 h-6" />
            ) : (
                <MoonIcon className="w-6 h-6" />
            )}
        </button>
    );
};

export default ThemeSwitcher;
