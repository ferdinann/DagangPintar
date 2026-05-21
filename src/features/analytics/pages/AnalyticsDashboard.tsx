import { AlertTriangle } from 'lucide-react';
import { GeminiAnalyticsData } from '../../../utils/mockGeminiData';
import { SentimentCard } from '../components/SentimentCard';
import { ProductTable } from '../components/ProductTable';

interface AnalyticsDashboardProps {
  data: GeminiAnalyticsData;
  onBack: () => void;
}

export function AnalyticsDashboard({ data, onBack }: AnalyticsDashboardProps) {
  return (
    <div className="flex flex-col min-h-full min-w-0">
      <SentimentCard summary={data.summary} distribution={data.sentiment_distribution} />

      <section className="px-4 md:px-8 pb-8 flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Product Analysis Table */}
        <div className="lg:col-span-2 flex flex-col min-w-0">
          <ProductTable products={data.product_analysis} />
        </div>

        {/* Urgent AI Alerts & Gemini Confidence */}
        <div className="flex flex-col min-w-0 gap-6">
          <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg border border-slate-800">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
                <AlertTriangle className="w-4 h-4 text-white" strokeWidth={3} />
              </div>
              <h3 className="font-bold">Wawasan Mendesak</h3>
            </div>
            
            <div className="space-y-4">
              {data.urgent_alerts?.map((alert, idx) => (
                <div key={idx} className="space-y-4">
                  <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                    <p className="text-xs text-indigo-300 font-bold mb-1 uppercase tracking-wider">Konteks Terdeteksi</p>
                    <p className="text-sm text-slate-200 leading-relaxed">{alert.context}</p>
                  </div>
                  <div className="p-4 bg-indigo-600 rounded-xl">
                    <p className="text-xs text-white/70 font-bold mb-1 uppercase tracking-wider">Saran Intervensi</p>
                    <p className="text-sm text-white font-medium">{alert.suggested_response}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex-1">
            <h3 className="font-bold text-slate-800 mb-4">Akurasi Analisis</h3>
            <div className="relative pt-1">
              <div className="flex mb-2 items-center justify-between">
                <div>
                  <span className="text-xs font-semibold py-1 px-2 uppercase rounded-full text-emerald-600 bg-emerald-200">Analisis Valid</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-semibold inline-block text-emerald-600">98.4%</span>
                </div>
              </div>
              <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-emerald-100">
                <div style={{ width: "98.4%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-emerald-500"></div>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 italic uppercase mt-2">Memroses {data.summary.total_comments} baris komentar via Structured JSON.</p>
          </div>
        </div>
      </section>

      <div className="px-4 md:px-8 pb-8 flex justify-end">
        <button
          onClick={onBack}
          className="text-xs font-bold text-slate-500 border border-slate-200 px-3 py-1 rounded-lg hover:bg-slate-50 bg-white shadow-sm transition-colors"
        >
          &larr; Analisis Data Lain
        </button>
      </div>
    </div>
  );
}
