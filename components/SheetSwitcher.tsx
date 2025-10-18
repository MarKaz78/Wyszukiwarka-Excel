import React from 'react';

interface SheetSwitcherProps {
  sheetNames: string[];
  selectedSheet: string;
  onSheetChange: (sheetName: string) => void;
}

const SheetSwitcher: React.FC<SheetSwitcherProps> = ({ sheetNames, selectedSheet, onSheetChange }) => {
  return (
    <div className="overflow-x-auto bg-slate-50/50 dark:bg-slate-800/50">
        <div role="tablist" aria-label="Sheet tabs" className="flex border-b border-slate-200 dark:border-slate-700">
            {sheetNames.map(name => (
                <button
                    key={name}
                    role="tab"
                    aria-selected={selectedSheet === name}
                    aria-controls={`sheet-panel-${name}`}
                    onClick={() => onSheetChange(name)}
                    className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors duration-150 whitespace-nowrap focus:outline-none focus:z-10 focus-visible:bg-slate-100 dark:focus-visible:bg-slate-700/50 ${
                        selectedSheet === name
                            ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 font-semibold'
                            : 'border-transparent text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50 hover:text-slate-700 dark:hover:text-slate-300'
                    }`}
                >
                    {name}
                </button>
            ))}
        </div>
    </div>
  );
};

export default SheetSwitcher;