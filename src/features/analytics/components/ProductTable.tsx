import { GeminiAnalyticsData } from '../../../utils/mockGeminiData';
import { cn } from '../../../lib/utils';

interface ProductTableProps {
  products: GeminiAnalyticsData['product_analysis'];
}

export function ProductTable({ products }: ProductTableProps) {
  const getActionBadge = (action: string) => {
    switch (action) {
      case 'RESTOCK':
        return <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded uppercase">RESTOCK</span>;
      case 'STOP_RESTOCK':
        return <span className="px-2 py-1 bg-rose-100 text-rose-700 text-[10px] font-bold rounded uppercase">STOP_RESTOCK</span>;
      case 'FLASH_SALE':
        return <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-[10px] font-bold rounded uppercase">FLASH_SALE</span>;
      default:
        return <span className="px-2 py-1 bg-slate-100 text-slate-700 text-[10px] font-bold rounded uppercase">{action}</span>;
    }
  };

  return (
    <div className="h-full bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between shrink-0">
        <h3 className="font-bold text-slate-800">Analisis Tren Produk</h3>
        <button className="text-xs font-bold text-indigo-600 border border-indigo-200 px-3 py-1 rounded-lg hover:bg-indigo-50">
          Ekspor JSON
        </button>
      </div>
      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left min-w-[600px]">
          <thead>
            <tr className="text-[11px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50">
              <th className="px-6 py-4">Nama Produk</th>
              <th className="px-6 py-4">Sebutan</th>
              <th className="px-6 py-4">Skor</th>
              <th className="px-6 py-4">Feedback Utama</th>
              <th className="px-6 py-4 text-right">Rekomendasi</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-slate-50">
            {products.map((product, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-slate-700 whitespace-nowrap">
                  {product.product_name}
                </td>
                <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                  {product.mentions_count}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={cn(
                    "font-bold",
                    product.sentiment_score > 0.5 ? "text-emerald-500" : "text-rose-500"
                  )}>
                    {product.sentiment_score.toFixed(2)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1">
                    {product.top_issues && product.top_issues.length > 0 && (
                      <span className="text-xs text-rose-600 block">
                        <span className="font-semibold px-1.5 py-0.5 bg-rose-100 rounded-sm mr-1">Keluhan</span>
                        {product.top_issues.join(', ')}
                      </span>
                    )}
                    {product.top_praises && product.top_praises.length > 0 && (
                      <span className="text-xs text-emerald-600 block">
                        <span className="font-semibold px-1.5 py-0.5 bg-emerald-100 rounded-sm mr-1">Pujian</span>
                        {product.top_praises.join(', ')}
                      </span>
                    )}
                    {(!product.top_issues?.length && !product.top_praises?.length) && (
                      <span className="text-xs text-slate-400 italic">Tidak ada feedback dominan</span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-right whitespace-nowrap">
                  {getActionBadge(product.recommended_action)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
