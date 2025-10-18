import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { ExcelRow } from './types';
import FileUpload from './components/FileUpload';
import DataTable from './components/DataTable';
import SearchBar from './components/SearchBar';
import DetailsModal from './components/DetailsModal';
import InfoModal from './components/InfoModal';
import { FileSpreadsheetIcon, UploadCloudIcon, InfoIcon } from './components/Icons';
import { useLanguage } from './LanguageContext';
import LanguageSwitcher from './components/LanguageSwitcher';
import ThemeSwitcher from './components/ThemeSwitcher';
import SheetSwitcher from './components/SheetSwitcher';

// This makes TypeScript aware of the XLSX object from the CDN
declare var XLSX: any;

const findDefaultIdentifierColumns = (headers: string[]): string[] => {
    const lowerCaseHeaders = headers.map(h => ({ original: h, lower: h.toLowerCase() }));
    
    // Define synonym groups for parts of the identifier
    const synonymGroups = [
        ['nazwa', 'name', 'element', 'oznaczenie', 'mark'], // Part 1: Main name/mark
        ['rodzaj', 'materiał', 'kind', 'material', 'type'], // Part 2: Type/Material
        ['typ', 'wymiar', 'dimension', 'size', 'profil', 'profile'] // Part 3: Dimension/Profile
    ];
    
    const defaultCols: string[] = [];
    const usedOriginalHeaders = new Set<string>();

    for (const group of synonymGroups) {
        for (const synonym of group) {
            const foundHeader = lowerCaseHeaders.find(h => h.lower.includes(synonym));
            if (foundHeader && !usedOriginalHeaders.has(foundHeader.original)) {
                defaultCols.push(foundHeader.original);
                usedOriginalHeaders.add(foundHeader.original);
                break; // Move to the next group after finding one match in this group
            }
        }
    }
    
    // If no specific columns were found, fallback to the first header.
    if (defaultCols.length === 0 && headers.length > 0) {
        defaultCols.push(headers[0]);
    }
    
    return defaultCols;
};

const App: React.FC = () => {
  const { t } = useLanguage();
  const [data, setData] = useState<ExcelRow[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [sheets, setSheets] = useState<Record<string, ExcelRow[]>>({});
  const [sheetNames, setSheetNames] = useState<string[]>([]);
  const [selectedSheet, setSelectedSheet] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [searchColumn, setSearchColumn] = useState<string>('all'); // 'all' means all columns
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [fileName, setFileName] = useState<string>('');
  const [selectedRow, setSelectedRow] = useState<ExcelRow | null>(null);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState<boolean>(false);
  const [identifierColumns, setIdentifierColumns] = useState<string[]>([]);

  const handleFileProcessed = useCallback((file: File) => {
    setIsLoading(true);
    setError(null);
    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const fileData = e.target?.result;
        if (!fileData) {
            throw new Error(t('errorReadingFile'));
        }
        const workbook = XLSX.read(fileData, { type: 'binary' });

        const loadedSheets: Record<string, ExcelRow[]> = {};
        workbook.SheetNames.forEach((sheetName: string) => {
            const worksheet = workbook.Sheets[sheetName];
            const jsonData: ExcelRow[] = XLSX.utils.sheet_to_json(worksheet);
            if (jsonData.length > 0) { // Only add sheets that contain data
                loadedSheets[sheetName] = jsonData;
            }
        });

        const availableSheetNames = Object.keys(loadedSheets);
        if (availableSheetNames.length === 0) {
            throw new Error(t('errorEmptyFile'));
        }
        
        setSheets(loadedSheets);
        setSheetNames(availableSheetNames);
        setSelectedSheet(availableSheetNames[0]); // Select first sheet, which triggers useEffect
      } catch (err) {
        setError(t('errorProcessingFile'));
        console.error(err);
        resetState();
      } finally {
        setIsLoading(false);
      }
    };
    reader.onerror = () => {
        setError(t('errorReadingFile'));
        setIsLoading(false);
    }
    reader.readAsBinaryString(file);
  }, [t]);

  useEffect(() => {
    if (selectedSheet && sheets[selectedSheet]) {
      const sheetData = sheets[selectedSheet];
      const newHeaders = sheetData.length > 0 ? Object.keys(sheetData[0]) : [];
      setData(sheetData);
      setHeaders(newHeaders);
      setIdentifierColumns(findDefaultIdentifierColumns(newHeaders));
      setSearchTerm('');
      setSearchColumn('all');
    }
  }, [selectedSheet, sheets]);

  const filteredData = useMemo(() => {
    if (!searchTerm) {
      return data;
    }
    const lowercasedFilter = searchTerm.toLowerCase();
    
    return data.filter((row) => {
      if (searchColumn === 'all') {
        return Object.values(row).some((value) =>
          String(value).toLowerCase().includes(lowercasedFilter)
        );
      } else {
        const cellValue = row[searchColumn];
        return cellValue !== undefined && cellValue !== null && String(cellValue).toLowerCase().includes(lowercasedFilter);
      }
    });
  }, [data, searchTerm, searchColumn]);
  
  const resetState = () => {
      setData([]);
      setHeaders([]);
      setSheets({});
      setSheetNames([]);
      setSelectedSheet('');
      setSearchTerm('');
      setSearchColumn('all');
      setError(null);
      setIsLoading(false);
      setFileName('');
      setSelectedRow(null);
      setIdentifierColumns([]);
  }

  const handleRowClick = (row: ExcelRow) => {
    setSelectedRow(row);
  };

  const handleCloseModal = () => {
    setSelectedRow(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 transition-colors duration-300">
      <main className="container mx-auto p-4 md:p-8">
        <header className="relative text-center mb-8">
            <div className="inline-flex items-center gap-3 mb-2">
                <FileSpreadsheetIcon className="w-10 h-10 text-emerald-500" />
                <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {t('title')}
                </h1>
            </div>
            <p className="text-lg text-slate-600 dark:text-slate-400">
                {t('description')}
            </p>
            <div className="absolute top-0 right-0 flex items-center gap-2">
                <LanguageSwitcher />
                <ThemeSwitcher />
                <button
                    onClick={() => setIsInfoModalOpen(true)}
                    className="p-2 text-slate-500 hover:text-emerald-500 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors rounded-full hover:bg-slate-200 dark:hover:bg-slate-700"
                    aria-label={t('appInfo')}
                >
                    <InfoIcon className="w-6 h-6" />
                </button>
            </div>
        </header>

        {error && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-md shadow-md" role="alert">
                <p className="font-bold">{t('errorOccurred')}</p>
                <p>{error}</p>
            </div>
        )}

        {data.length === 0 ? (
            <FileUpload onFileProcessed={handleFileProcessed} isLoading={isLoading} />
        ) : (
            <div className="space-y-6">
                 <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <div className="p-6">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <div>
                                <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">{t('loadedDatabase')}</h2>
                                <p className="text-slate-500 dark:text-slate-400 mt-1">{t('file')}: <span className="font-medium text-emerald-600 dark:text-emerald-400">{fileName}</span></p>
                                <p className="text-slate-500 dark:text-slate-400 mt-2">{t('rowsFound', { count: data.length })}</p>
                            </div>
                            <button 
                                onClick={resetState}
                                className="flex-shrink-0 flex items-center gap-2 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-semibold py-2 px-4 rounded-lg transition-all duration-200 shadow-sm"
                            >
                                <UploadCloudIcon className="w-5 h-5"/>
                                {t('uploadNewFile')}
                            </button>
                        </div>
                    </div>
                    
                    {sheetNames.length > 1 && (
                         <div className="border-t border-slate-200 dark:border-slate-700">
                            <SheetSwitcher 
                                sheetNames={sheetNames}
                                selectedSheet={selectedSheet}
                                onSheetChange={setSelectedSheet}
                            />
                        </div>
                    )}
                </div>

                <div className="sticky top-4 z-10">
                  <SearchBar 
                      searchTerm={searchTerm} 
                      setSearchTerm={setSearchTerm}
                      placeholder={t('searchPlaceholder', { count: data.length })}
                      columns={headers}
                      selectedColumn={searchColumn}
                      onColumnChange={setSearchColumn}
                  />
                </div>
                
                <DataTable headers={headers} data={filteredData} searchTerm={searchTerm} onRowClick={handleRowClick} totalRows={data.length} />
            </div>
        )}
      </main>
      
      <DetailsModal 
        row={selectedRow} 
        onClose={handleCloseModal} 
        searchTerm={searchTerm} 
        headers={headers}
        identifierColumns={identifierColumns}
        onIdentifierColumnsChange={setIdentifierColumns}
      />
      <InfoModal isOpen={isInfoModalOpen} onClose={() => setIsInfoModalOpen(false)} />

       <footer 
            className="text-center p-4 text-sm text-slate-500 dark:text-slate-400"
            dangerouslySetInnerHTML={{ __html: t('footer') }}
        />
    </div>
  );
};

export default App;