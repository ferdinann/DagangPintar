import { useState, useCallback } from 'react';
import { GeminiAnalyticsData, mockGeminiData } from '../../../utils/mockGeminiData';

export function useAnalyticsData() {
  const [data, setData] = useState<GeminiAnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processData = useCallback(async (fileContent?: string) => {
    setIsLoading(true);
    setError(null);
    try {
      if (fileContent) {
        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ mode: 'file', payload: fileContent }),
        });
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || 'Terjadi kesalahan saat menghubungi API.');
        }

        const resultData = await response.json();
        setData(resultData);
      } else {
        // Fallback or handle cases where fileContent is inadvertently missing
        throw new Error('Data file kosong atau tidak valid.');
      }
    } catch (err: any) {
      setError(err.message || 'Gagal memproses data analisis.');
      setData(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const processUrl = useCallback(async (url: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'url', payload: url }),
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Gagal terhubung ke link live stream.');
      }

      const resultData = await response.json();
      setData(resultData);
    } catch (err: any) {
      setError(err.message || 'Gagal terhubung ke stream.');
      setData(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const resetData = useCallback(() => {
    setData(null);
    setError(null);
  }, []);

  return {
    data,
    isLoading,
    error,
    processData,
    processUrl,
    resetData
  };
}
