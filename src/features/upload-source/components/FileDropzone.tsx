import React, { useState, useCallback } from 'react';
import { UploadCloud, FileType, CheckCircle2 } from 'lucide-react';
import { cn } from '../../../lib/utils';

interface FileDropzoneProps {
  onFileAccepted?: (file: File) => void;
}

export function FileDropzone({ onFileAccepted }: FileDropzoneProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      onFileAccepted?.(file);
    }
  }, [onFileAccepted]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setSelectedFile(file);
      onFileAccepted?.(file);
    }
  }, [onFileAccepted]);

  return (
    <div
      className={cn(
        "relative flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 transition-colors cursor-pointer",
        isDragActive 
          ? "border-indigo-500 bg-indigo-50" 
          : "border-slate-300 bg-white hover:border-indigo-400 hover:bg-slate-50",
        selectedFile && "border-emerald-500 bg-emerald-50"
      )}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => document.getElementById('file-upload')?.click()}
    >
      <input 
        id="file-upload" 
        type="file" 
        className="hidden" 
        accept=".csv,.txt" 
        onChange={handleFileInput}
      />
      
      {selectedFile ? (
        <div className="flex flex-col items-center text-center">
          <CheckCircle2 className="mb-3 h-10 w-10 text-emerald-500" />
          <p className="text-sm font-medium text-emerald-800">{selectedFile.name}</p>
          <p className="mt-1 text-xs text-emerald-600">File siap diproses</p>
        </div>
      ) : (
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 rounded-full bg-indigo-100 p-3">
            <UploadCloud className="h-8 w-8 text-indigo-600" />
          </div>
          <p className="mb-1 text-sm font-semibold text-slate-700">
            Klik untuk memilih atau tarik file ke area ini
          </p>
          <p className="text-xs text-slate-500 mb-4">
            Mendukung format CSV atau TXT yang berisi log komentar Live Commerce
          </p>
          <div className="flex gap-2">
            <span className="flex items-center rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
              <FileType className="mr-1 h-3 w-3" /> CSV
            </span>
            <span className="flex items-center rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
              <FileType className="mr-1 h-3 w-3" /> TXT
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
