
import React, { useState, useCallback, useRef } from 'react';
import { UploadCloudIcon, LoaderIcon } from './Icons';

interface FileUploadProps {
  onFileProcessed: (file: File) => void;
  isLoading: boolean;
}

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
    </div>
  );
};

export default FileUpload;
