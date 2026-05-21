export interface GeminiAnalyticsData {
  summary: {
    total_comments: number;
    dominant_sentiment: string;
    alert_level: string;
  };
  sentiment_distribution: {
    positive: number;
    neutral: number;
    negative: number;
  };
  product_analysis: Array<{
    product_name: string;
    mentions_count: number;
    sentiment_score: number;
    top_issues: string[];
    top_praises: string[];
    recommended_action: string;
  }>;
  urgent_alerts: Array<{
    context: string;
    suggested_response: string;
  }>;
}

export const mockGeminiData: GeminiAnalyticsData = {
  summary: {
    total_comments: 520,
    dominant_sentiment: "Negative",
    alert_level: "High",
  },
  sentiment_distribution: {
    positive: 15,
    neutral: 25,
    negative: 60,
  },
  product_analysis: [
    {
      product_name: "Kemeja Flanel Slimfit",
      mentions_count: 180,
      sentiment_score: 0.15,
      top_issues: ["Bahan agak panas", "Ukuran M kekecilan"],
      top_praises: ["Warna sesuai foto"],
      recommended_action: "STOP_RESTOCK",
    },
    {
      product_name: "T-Shirt Oversize Black",
      mentions_count: 240,
      sentiment_score: 0.88,
      top_issues: ["Stok cepat habis"],
      top_praises: ["Bahan tebal kain premium", "Sangat adem"],
      recommended_action: "RESTOCK",
    },
  ],
  urgent_alerts: [
    {
      context:
        "Banyak keluhan ukuran kemeja flanel tidak akurat di live 10 menit terakhir.",
      suggested_response:
        "Buat pengumuman sematkan pin klarifikasi ukuran di layar live chat.",
    },
  ],
};
