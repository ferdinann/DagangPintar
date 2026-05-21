import { cn } from '../../../lib/utils';
import { GeminiAnalyticsData } from '../../../utils/mockGeminiData';

interface SentimentCardProps {
  summary: GeminiAnalyticsData['summary'];
  distribution: GeminiAnalyticsData['sentiment_distribution'];
}

export function SentimentCard({ summary, distribution }: SentimentCardProps) {
  const isHighAlert = summary.alert_level.toLowerCase() === 'high';
  const isNegativeDominant = summary.dominant_sentiment.toLowerCase() === 'negative';

  const total = summary.total_comments;
  const pPos = (distribution.positive / total) * 100;
  const pNeu = (distribution.neutral / total) * 100;
  const pNeg = (distribution.negative / total) * 100;

  return (
    <section className="p-4 md:p-8 pb-6 md:pb-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Total Comments */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Total Komentar</p>
        <div className="flex items-end gap-2">
          <span className="text-3xl font-bold text-slate-900">{summary.total_comments}</span>
          <span className="text-emerald-500 text-xs font-bold mb-1.5">+12% vs live sblm</span>
        </div>
      </div>
      
      {/* Dominant Sentiment */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Sentimen Dominan</p>
        <div className="flex items-center gap-3">
          <div className={cn("w-3 h-3 rounded-full animate-pulse", isNegativeDominant ? "bg-rose-500" : "bg-emerald-500")}></div>
          <span className={cn("text-3xl font-bold", isNegativeDominant ? "text-rose-600" : "text-emerald-600")}>
            {summary.dominant_sentiment}
          </span>
        </div>
      </div>

      {/* Alert Level */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Peringatan</p>
        <div className="flex items-center gap-2">
          <div className={cn("px-3 py-1 text-sm font-bold rounded-full uppercase", isHighAlert ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700")}>
            {summary.alert_level} {isHighAlert ? 'KRITIS' : 'OK'}
          </div>
        </div>
      </div>

      {/* Sentiment Mix */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Distribusi</p>
        <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden flex mt-2">
          <div className="h-full bg-emerald-500" style={{ width: `${pPos}%` }}></div>
          <div className="h-full bg-slate-300" style={{ width: `${pNeu}%` }}></div>
          <div className="h-full bg-rose-500" style={{ width: `${pNeg}%` }}></div>
        </div>
        <div className="flex justify-between text-[10px] mt-2 font-medium text-slate-500 uppercase">
          <span>Pos {Math.round(pPos)}%</span>
          <span>Neu {Math.round(pNeu)}%</span>
          <span>Neg {Math.round(pNeg)}%</span>
        </div>
      </div>
    </section>
  );
}
