import { useState } from 'react';
import { Bot, Loader2, Link as LinkIcon, FileText } from 'lucide-react';
import { FileDropzone } from '../components/FileDropzone';

interface DataIngestionPageProps {
  onProcessData: (fileContent?: string) => Promise<void>;
  onProcessUrl: (url: string) => Promise<void>;
  isLoading: boolean;
  error?: string | null;
}

export function DataIngestionPage({ onProcessData, onProcessUrl, isLoading, error }: DataIngestionPageProps) {
  const [mode, setMode] = useState<'file' | 'link'>('file');
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState('');

  const handleProcessBtn = async () => {
    if (mode === 'file') {
      if (!file) return;
      const text = await file.text();
      await onProcessData(text);
    } else {
      if (!url) return;
      await onProcessUrl(url);
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl pt-6 md:pt-10 px-4 pb-10">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100">
          <Bot className="h-8 w-8 text-indigo-600" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-3">
          Mulai Analisis Live Commerce Anda
        </h1>
        <p className="text-lg text-slate-600">
          Unggah log komentar atau tempel url live streaming Anda, dan AI Copilot akan mengekstrak tren sentimen, 
          keluhan produk, serta rekomendasi stok secara otomatis.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
        {error && (
          <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 p-4 shadow-sm text-sm text-rose-700">
            <strong>Gagal memproses data:</strong> {error}
          </div>
        )}

        <div className="flex p-1 bg-slate-100 rounded-xl mb-6">
          <button 
            onClick={() => setMode('file')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-lg transition-all ${
              mode === 'file' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <FileText className="w-4 h-4" /> Upload File CSV
          </button>
          <button 
            onClick={() => setMode('link')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-lg transition-all ${
              mode === 'link' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <LinkIcon className="w-4 h-4" /> Link Live Stream
          </button>
        </div>

        {mode === 'file' ? (
          <>
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-slate-800 mb-1">Unggah Data Komentar (CSV/TXT)</h2>
              <p className="text-sm text-slate-500">File berisi riwayat chat penonton selama sesi live.</p>
            </div>
            <FileDropzone onFileAccepted={(acceptedFile) => setFile(acceptedFile)} />
          </>
        ) : (
          <div className="mb-6 space-y-4">
             <div>
              <h2 className="text-lg font-semibold text-slate-800 mb-1">Tempel Tautan Live Streaming</h2>
              <p className="text-sm text-slate-500">AI akan menyambung ke live-stream dan memulai analisis sentimen seketika.</p>
             </div>
             <div>
               <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="live-url">URL Live Stream</label>
               <input
                 id="live-url"
                 type="url"
                 value={url}
                 onChange={(e) => setUrl(e.target.value)}
                 placeholder="https://tiktok.com/@username/live"
                 className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
               />
             </div>
          </div>
        )}

        <div className="mt-8 flex items-center justify-end border-t border-slate-100 pt-6">
          <button
            onClick={handleProcessBtn}
            disabled={isLoading || (mode === 'file' ? !file : !url)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                Memproses...
              </>
            ) : (
              'Mulai Analisis'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
