import React, { useState, useCallback, useRef } from 'react';
import { UploadCloudIcon, LoaderIcon, DownloadIcon } from './Icons';

interface FileUploadProps {
  onFileProcessed: (file: File) => void;
  isLoading: boolean;
}

// Make XLSX globally available to this module
declare var XLSX: any;

const FileUpload: React.FC<FileUploadProps> = ({ onFileProcessed, isLoading }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileProcessed(e.dataTransfer.files[0]);
    }
  }, [onFileProcessed]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileProcessed(e.target.files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleDownloadSample = (e: React.MouseEvent<HTMLButtonElement>) => {
    const sampleData = [
      { "ID Elementu": "WALL-001", "Nazwa": "Ściana nośna", "Materiał": "Beton C25/30", "Objętość (m3)": 12.5, "Kondygnacja": "Parter" },
      { "ID Elementu": "WIN-001", "Nazwa": "Okno fasadowe", "Materiał": "Aluminium", "Szerokość (mm)": 1500, "Wysokość (mm)": 1200 },
      { "ID Elementu": "DOOR-001", "Nazwa": "Drzwi wejściowe", "Materiał": "Stal", "Szerokość (mm)": 900, "Wysokość (mm)": 2100 },
      { "ID Elementu": "BEAM-001", "Nazwa": "Belka stropowa", "Materiał": "Stal S235JR", "Długość (m)": 6.0, "Kondygnacja": "Parter" },
      { "ID Elementu": "SLAB-001", "Nazwa": "Płyta stropowa", "Materiał": "Beton C25/30", "Powierzchnia (m2)": 50.0, "Kondygnacja": "Parter" },
    ];
    
    try {
      const worksheet = XLSX.utils.json_to_sheet(sampleData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Przykładowe Dane");
      
      const columnWidths = Object.keys(sampleData[0]).map(key => ({
          wch: Math.max(key.length, ...sampleData.map(row => String(row[key as keyof typeof row]).length)) + 2
      }));
      worksheet['!cols'] = columnWidths;

      XLSX.writeFile(workbook, "przykladowy_plik_schematu.xlsx");
    } catch (error) {
        console.error("Błąd podczas generowania przykładowego pliku:", error);
    }
  };

  const dropzoneClasses = `
    flex flex-col items-center justify-center w-full p-8 
    border-4 border-dashed rounded-xl cursor-pointer 
    transition-all duration-300 ease-in-out
    ${isDragging 
      ? 'border-emerald-500 bg-emerald-50 dark:bg-slate-800' 
      : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800/50 hover:border-emerald-400 hover:bg-slate-50 dark:hover:bg-slate-800'}
  `;

  return (
    <div className="max-w-2xl mx-auto">
        <div 
          className={dropzoneClasses}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={handleClick}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx, .xls, .csv"
            className="hidden"
            onChange={handleFileChange}
            disabled={isLoading}
          />
          {isLoading ? (
              <>
                <LoaderIcon className="w-16 h-16 text-emerald-500 animate-spin mb-4" />
                <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-300">Przetwarzanie pliku...</h3>
                <p className="text-slate-500 dark:text-slate-400 mt-1">To może potrwać chwilę.</p>
              </>
          ) : (
            <>
              <UploadCloudIcon className={`w-16 h-16 mb-4 transition-colors ${isDragging ? 'text-emerald-500' : 'text-slate-400 dark:text-slate-500'}`} />
              <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-300">
                <span className="text-emerald-500">Kliknij, aby wgrać</span> lub przeciągnij i upuść
              </h3>
              <p className="text-slate-500 dark:text-slate-400 mt-1">Obsługiwane formaty: XLSX, XLS, CSV</p>
            </>
          )}
        </div>
        <div className="text-center mt-6">
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Nie wiesz jak zacząć? Sprawdź poprawny format danych.</p>
            <button
                onClick={handleDownloadSample}
                disabled={isLoading}
                className="inline-flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 hover:underline font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <DownloadIcon className="w-4 h-4" />
                <span>Pobierz przykładowy plik schematu (.xlsx)</span>
            </button>
        </div>
    </div>
  );
};

export default FileUpload;