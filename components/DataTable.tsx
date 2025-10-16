
import React from 'react';
import { ExcelRow } from '../types';
import { TableIcon, SearchXIcon } from './Icons';
import { useLanguage } from '../LanguageContext';

interface DataTableProps {
  headers: string[];
  data: ExcelRow[];
  searchTerm: string;
  onRowClick: (row: ExcelRow) => void;
  totalRows: number;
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


const DataTable: React.FC<DataTableProps> = ({ headers, data, searchTerm, onRowClick, totalRows }) => {
    const { t } = useLanguage();

    if (data.length === 0 && searchTerm) {
        return (
            <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-lg text-center border border-slate-200 dark:border-slate-700">
                <SearchXIcon className="w-16 h-16 mx-auto text-slate-400 dark:text-slate-500 mb-4" />
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">{t('noResults')}</h3>
                <p className="text-slate-500 dark:text-slate-400 mt-2">
                    {t('noRowsFoundFor')} "<span className="font-bold">{searchTerm}</span>".
                </p>
                <p className="text-slate-500 dark:text-slate-400">{t('tryDifferentKeyword')}</p>
            </div>
        )
    }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden border border-slate-200 dark:border-slate-700">
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                <thead className="text-xs text-slate-700 uppercase bg-slate-100 dark:bg-slate-700 dark:text-slate-300">
                    <tr>
                        {headers.map((header) => (
                            <th key={header} scope="col" className="px-6 py-4 font-bold tracking-wider whitespace-nowrap">
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, rowIndex) => (
                        <tr 
                            key={rowIndex} 
                            className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600/50 transition-colors cursor-pointer"
                            onClick={() => onRowClick(row)}
                        >
                            {headers.map((header, cellIndex) => (
                                <td key={`${rowIndex}-${cellIndex}`} className="px-6 py-4 text-slate-800 dark:text-slate-200 whitespace-nowrap">
                                    <Highlight text={String(row[header])} highlight={searchTerm} />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        <div className="p-4 bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-600 dark:text-slate-400 flex items-center justify-between">
            <span>
                {t('showing')} <span className="font-bold">{data.length}</span> {t('of')} <span className="font-bold">{totalRows}</span> {t('results')}
            </span>
            <TableIcon className="w-5 h-5"/>
        </div>
    </div>
  );
};

export default DataTable;
