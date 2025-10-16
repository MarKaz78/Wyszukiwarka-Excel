
import React from 'react';
import { SearchIcon, ChevronDownIcon } from './Icons';
import { useLanguage } from '../LanguageContext';

interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  placeholder?: string;
  columns: string[];
  selectedColumn: string;
  onColumnChange: (column: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  searchTerm, 
  setSearchTerm, 
  placeholder, 
  columns, 
  selectedColumn, 
  onColumnChange 
}) => {
  const { t } = useLanguage();

  return (
    <div className="flex items-stretch w-full shadow-lg rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-emerald-500 transition-all duration-200 overflow-hidden">
      <div className="flex items-center pl-4 pointer-events-none">
        <SearchIcon className="w-5 h-5 text-slate-400" />
      </div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder={placeholder || t('search')}
        className="flex-grow p-4 pl-2 text-md text-slate-900 dark:text-white bg-transparent focus:outline-none"
        aria-label={t('searchField')}
      />
      <div className="relative flex items-center border-l border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50">
        <select
          value={selectedColumn}
          onChange={(e) => onColumnChange(e.target.value)}
          className="appearance-none cursor-pointer h-full font-medium bg-transparent py-4 pl-4 pr-10 text-md text-slate-600 dark:text-slate-300 focus:outline-none hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          aria-label={t('selectColumn')}
        >
          <option value="all">{t('allColumns')}</option>
          {columns.map(col => (
            <option key={col} value={col}>{col}</option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-slate-500 dark:text-slate-400">
          <ChevronDownIcon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
