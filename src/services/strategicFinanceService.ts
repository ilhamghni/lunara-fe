// Dummy data implementation for Strategic Finance - No backend integration
// THIS FILE IS TEMPORARY
// Type definitions for Strategic Finance data structures

export interface RevenueGrowthMetrics {
  current_period_revenue: number;
  previous_period_revenue: number;
  growth_rate: number;
  growth_trend: "up" | "down" | "stable";
  month_over_month: number;
  year_over_year: number;
  predicted_next_period: number;
}

export interface ProfitMarginMetrics {
  gross_margin: number;
  operating_margin: number;
  net_margin: number;
  gross_profit: number;
  operating_profit: number;
  net_profit: number;
  profit_trend: "up" | "down" | "stable";
  margin_healthy: boolean;
}

export interface CashPositionMetrics {
  current_cash_balance: number;
  monthly_burn_rate: number;
  cash_runway_months: number;
  operating_cash_flow: number;
  free_cash_flow: number;
  quick_ratio: number;
  cash_flow_trend: "up" | "down" | "stable";
  liquidity_alert: boolean;
}

export interface OperationalMetrics {
  burn_rate: number;
  burn_rate_sustainability: number;
  revenue_per_transaction: number;
  average_transaction_size: number;
  transaction_count: number;
  customer_acquisition: number;
  expense_efficiency: number;
}

export interface StrategicFinanceKPIs {
  revenue_growth: RevenueGrowthMetrics;
  profit_margins: ProfitMarginMetrics;
  cash_position: CashPositionMetrics;
  operational_metrics: OperationalMetrics;
  calculated_at: string;
  period_start: string;
  period_end: string;
}

export interface FinancialHealthIndicator {
  indicator: string;
  value: number;
  status: "excellent" | "good" | "fair" | "poor" | "critical";
  trend: "improving" | "stable" | "declining";
  description: string;
}

export interface FinancialScoreBreakdown {
  revenue_score: number;
  profitability_score: number;
  cash_flow_score: number;
  growth_score: number;
  efficiency_score: number;
  liquidity_score: number;
}

export interface FinancialHealthScore {
  overall_score: number;
  health_grade: "A" | "B" | "C" | "D" | "F";
  score_breakdown: FinancialScoreBreakdown;
  health_indicators: FinancialHealthIndicator[];
  recommendations: string[];
  risk_level: "low" | "moderate" | "high" | "critical";
}

export interface CashFlowPeriod {
  period: string;
  start_date: string;
  end_date: string;
  cash_inflows: number;
  cash_outflows: number;
  net_cash_flow: number;
  ending_balance: number;
}

export interface SeasonalPattern {
  pattern: string;
  description: string;
  impact: number;
  months: number[];
}

export interface CashFlowHealthMetrics {
  cash_conversion_cycle: number;
  working_capital_ratio: number;
  cash_flow_to_debt_ratio: number;
  operating_cash_flow_ratio: number;
  cash_flow_volatility: number;
}

export interface CashFlowAnalysis {
  current_period: CashFlowPeriod;
  previous_period: CashFlowPeriod;
  monthly_trends: CashFlowPeriod[];
  forecast: CashFlowPeriod[];
  seasonal_patterns: SeasonalPattern[];
  cash_flow_health: CashFlowHealthMetrics;
}

export interface KeyFinding {
  category: string;
  finding: string;
  impact: "high" | "medium" | "low";
  trend: "positive" | "negative" | "neutral";
  value: number;
  description: string;
}

export interface StrategicPriority {
  priority: string;
  description: string;
  impact: string;
  timeframe: string;
  resources: string;
  kpis: string[];
}

export interface GrowthOpportunity {
  opportunity: string;
  description: string;
  potential_roi: number;
  investment: number;
  timeframe: string;
  probability: number;
  risk_level: string;
}

export interface RiskFactor {
  risk: string;
  description: string;
  probability: number;
  impact: string;
  category: string;
  mitigation: string;
  monitoring_kpi: string;
}

export interface ActionItem {
  action: string;
  description: string;
  priority: "high" | "medium" | "low";
  timeframe: "immediate" | "short-term" | "long-term";
  owner: string;
  due_date: string;
  kpi_impact: string[];
}

export interface PerformanceAlert {
  alert_type: string;
  severity: "critical" | "warning" | "info";
  message: string;
  metric: string;
  threshold: number;
  current_value: number;
  trigger_date: string;
}

export interface Recommendation {
  category: string;
  recommendation: string;
  rationale: string;
  expected_impact: string;
  implementation: string;
  priority: string;
  confidence: number;
}

export interface StrategicInsights {
  executive_summary: string;
  key_findings: KeyFinding[];
  strategic_priorities: StrategicPriority[];
  growth_opportunities: GrowthOpportunity[];
  risk_factors: RiskFactor[];
  action_items: ActionItem[];
  performance_alerts: PerformanceAlert[];
  recommendations: Recommendation[];
  generated_at: string;
}

export interface StrategicFinanceResponse {
  success: boolean;
  kpis?: StrategicFinanceKPIs;
  financial_health?: FinancialHealthScore;
  cash_flow_analysis?: CashFlowAnalysis;
  strategic_insights?: StrategicInsights;
  error_message?: string;
  generated_at: string;
}

export interface DashboardSummary {
  success: boolean;
  executive_summary: string;
  key_metrics: {
    revenue_growth: number;
    profit_margin: number;
    cash_runway: number;
    burn_rate: number;
  };
  health_score: {
    overall_score: number;
    health_grade: string;
    risk_level: string;
  };
  alerts: string[];
  recommendations: string[];
  generated_at: string;
}

export interface CustomAnalysisRequest {
  analysis_type: "kpis" | "health" | "cash_flow" | "insights" | "comprehensive";
  time_period: "month" | "quarter" | "year";
  start_date?: string;
  end_date?: string;
  filters?: Record<string, string | number | boolean>;
}

// Dummy Data Service Class - No backend integration
class StrategicFinanceService {
  constructor() {
    // No API client needed for dummy data implementation
  }

  // Get Strategic Finance KPIs - Dummy Data
  async getStrategicKPIs(
    timePeriod: "month" | "quarter" | "year" = "month"
  ): Promise<StrategicFinanceResponse> {
    const baseMultiplier =
      timePeriod === "year" ? 12 : timePeriod === "quarter" ? 3 : 1;

    return {
      success: true,
      kpis: {
        revenue_growth: {
          current_period_revenue: 45000000 * baseMultiplier, // 45 Juta IDR per bulan (1.5 juta/hari) - Usaha kecil
          previous_period_revenue: 60000000 * baseMultiplier, // 60 Juta IDR sebelumnya (2 juta/hari)
          growth_rate: -25.0, // Penurunan 25%
          growth_trend: "down",
          month_over_month: -15.2,
          year_over_year: -18.5,
          predicted_next_period: 38000000 * baseMultiplier, // Prediksi makin turun
        },
        profit_margins: {
          gross_margin: 35.5, // Margin gross lumayan
          operating_margin: 8.2, // Margin operasional rendah
          net_margin: -5.8, // Rugi bersih
          gross_profit: 15975000 * baseMultiplier, // 16 juta gross profit
          operating_profit: 3690000 * baseMultiplier, // 3.7 juta operating profit
          net_profit: -2610000 * baseMultiplier, // Rugi 2.6 juta per bulan
          profit_trend: "down",
          margin_healthy: false,
        },
        cash_position: {
          current_cash_balance: 25000000, // 25 Juta IDR - Kas usaha kecil
          monthly_burn_rate: 8500000, // 8.5 Juta IDR burn rate per bulan
          cash_runway_months: 2.9, // Hanya 2.9 bulan - Bahaya!
          operating_cash_flow: -3200000, // Cash flow negatif 3.2 juta
          free_cash_flow: -4100000, // Free cash flow negatif 4.1 juta
          quick_ratio: 0.7, // Likuiditas rendah
          cash_flow_trend: "down",
          liquidity_alert: true, // Alert aktif
        },
        operational_metrics: {
          burn_rate: 8500000, // 8.5 juta burn rate per bulan
          burn_rate_sustainability: 18.8, // Sangat rendah untuk usaha kecil
          revenue_per_transaction: 45000, // 45 ribu per transaksi
          average_transaction_size: 45000,
          transaction_count: 1000 * baseMultiplier, // 1000 transaksi per bulan
          customer_acquisition: 25 * baseMultiplier, // 25 customer baru per bulan
          expense_efficiency: 0.65, // Efisiensi rendah
        },
        calculated_at: new Date().toISOString(),
        period_start: new Date(
          Date.now() - 30 * 24 * 60 * 60 * 1000
        ).toISOString(),
        period_end: new Date().toISOString(),
      },
      generated_at: new Date().toISOString(),
    };
  }

  // Get Financial Health Analysis - Dummy Data
  async getFinancialHealth(
    _timePeriod: "month" | "quarter" | "year" = "month"
  ): Promise<StrategicFinanceResponse> {
    return {
      success: true,
      financial_health: {
        overall_score: 32, // Skor sangat rendah
        health_grade: "D", // Grade buruk
        score_breakdown: {
          revenue_score: 25, // Revenue menurun
          profitability_score: 15, // Profitabilitas sangat buruk
          cash_flow_score: 18, // Cash flow bermasalah
          growth_score: 22, // Pertumbuhan negatif
          efficiency_score: 35, // Efisiensi rendah
          liquidity_score: 28, // Likuiditas bermasalah
        },
        health_indicators: [
          {
            indicator: "Pertumbuhan Pendapatan",
            value: -14.3, // Negatif
            status: "critical",
            trend: "declining",
            description:
              "Penurunan pendapatan yang signifikan menunjukkan masalah serius dalam bisnis",
          },
          {
            indicator: "Posisi Kas",
            value: 2.8, // Runway pendek
            status: "critical",
            trend: "declining",
            description:
              "Runway kas sangat pendek, perusahaan dalam bahaya kehabisan dana operasional",
          },
          {
            indicator: "Margin Keuntungan",
            value: -2.3, // Margin negatif
            status: "critical",
            trend: "declining",
            description:
              "Margin keuntungan negatif menunjukkan perusahaan mengalami kerugian operasional",
          },
        ],
        recommendations: [
          "SEGERA kurangi pengeluaran operasional minimal 40% untuk memperpanjang runway kas",
          "Fokus pada produk/layanan dengan margin tertinggi dan hentikan lini bisnis yang merugi",
          "Cari pendanaan tambahan dalam 30 hari atau pertimbangkan merger/akuisisi",
          "Renegotiasi kontrak dengan supplier untuk mendapatkan terms pembayaran yang lebih baik",
          "Implementasi program retensi pelanggan untuk menghentikan penurunan revenue",
        ],
        risk_level: "critical", // Risiko sangat tinggi
      },
      generated_at: new Date().toISOString(),
    };
  }

  // Get Cash Flow Analysis - Dummy Data
  async getCashFlowAnalysis(
    _timePeriod: "month" | "quarter" | "year" = "month"
  ): Promise<StrategicFinanceResponse> {
    const generateMonthlyTrends = () => {
      const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"];
      return months.map((month, index) => ({
        period: `2024-${String(index + 1).padStart(2, "0")}-01`,
        start_date: `2024-${String(index + 1).padStart(2, "0")}-01`,
        end_date: `2024-${String(index + 1).padStart(2, "0")}-30`,
        cash_inflows: 2200000000 + index * 50000000 + Math.random() * 200000000,
        cash_outflows:
          1850000000 + index * 30000000 + Math.random() * 150000000,
        net_cash_flow: 350000000 + index * 20000000 + Math.random() * 100000000,
        ending_balance: 8000000000 + index * 100000000,
      }));
    };

    return {
      success: true,
      cash_flow_analysis: {
        current_period: {
          period: "2024-06-01",
          start_date: "2024-06-01",
          end_date: "2024-06-30",
          cash_inflows: 2500000000,
          cash_outflows: 1950000000,
          net_cash_flow: 550000000,
          ending_balance: 8500000000,
        },
        previous_period: {
          period: "2024-05-01",
          start_date: "2024-05-01",
          end_date: "2024-05-31",
          cash_inflows: 2350000000,
          cash_outflows: 1900000000,
          net_cash_flow: 450000000,
          ending_balance: 7950000000,
        },
        monthly_trends: generateMonthlyTrends(),
        forecast: [
          {
            period: "2024-07-01",
            start_date: "2024-07-01",
            end_date: "2024-07-31",
            cash_inflows: 2650000000,
            cash_outflows: 2000000000,
            net_cash_flow: 650000000,
            ending_balance: 9150000000,
          },
          {
            period: "2024-08-01",
            start_date: "2024-08-01",
            end_date: "2024-08-31",
            cash_inflows: 2750000000,
            cash_outflows: 2050000000,
            net_cash_flow: 700000000,
            ending_balance: 9850000000,
          },
        ],
        seasonal_patterns: [
          {
            pattern: "Q2 Growth",
            description: "Peningkatan aktivitas bisnis di kuartal kedua",
            impact: 15.2,
            months: [4, 5, 6],
          },
        ],
        cash_flow_health: {
          cash_conversion_cycle: 45,
          working_capital_ratio: 1.85,
          cash_flow_to_debt_ratio: 2.1,
          operating_cash_flow_ratio: 0.78,
          cash_flow_volatility: 12.3,
        },
      },
      generated_at: new Date().toISOString(),
    };
  }

  // Get Strategic Insights - Dummy Data
  async getStrategicInsights(
    _timePeriod: "month" | "quarter" | "year" = "month",
    _focusArea: string = "general"
  ): Promise<StrategicFinanceResponse> {
    return {
      success: true,
      strategic_insights: {
        executive_summary:
          "🚨 KONDISI DARURAT: Perusahaan menghadapi krisis finansial akut dengan penurunan revenue 14.3%, kerugian operasional, dan runway kas kritis hanya 2.8 bulan. Tanpa tindakan drastis segera, perusahaan berisiko bangkrut dalam 3 bulan.",
        key_findings: [
          {
            category: "Krisis Revenue",
            finding:
              "Revenue anjlok 14.3% akibat kehilangan pelanggan besar dan kompetisi yang ketat",
            impact: "high",
            trend: "negative",
            value: -14.3,
            description:
              "Penurunan drastis menunjukkan produk kehilangan daya saing dan customer churn tinggi",
          },
          {
            category: "Kerugian Operasional",
            finding:
              "Margin keuntungan negatif -2.3% menunjukkan struktur biaya yang tidak sustainable",
            impact: "high",
            trend: "negative",
            value: -2.3,
            description:
              "Setiap rupiah penjualan malah menghasilkan kerugian - model bisnis broken",
          },
          {
            category: "Krisis Likuiditas",
            finding:
              "Runway kas hanya 2.8 bulan dengan burn rate 750 juta/bulan - dalam zona bahaya",
            impact: "high",
            trend: "negative",
            value: 2.8,
            description:
              "Tanpa tindakan drastis, perusahaan akan kehabisan kas dalam 3 bulan",
          },
        ],
        strategic_priorities: [
          {
            priority: "Akselerasi Pertumbuhan",
            description:
              "Memanfaatkan momentum pertumbuhan dengan ekspansi ke segmen pasar baru",
            impact: "Berpotensi meningkatkan pendapatan 25-30% dalam 12 bulan",
            timeframe: "6-12 bulan",
            resources: "Rp 1.2 miliar untuk pemasaran dan pengembangan produk",
            kpis: ["Revenue Growth", "Market Share", "Customer Acquisition"],
          },
          {
            priority: "Optimasi Profitabilitas",
            description:
              "Meningkatkan margin melalui efisiensi operasional dan optimasi harga",
            impact: "Peningkatan margin bersih 3-5%",
            timeframe: "3-6 bulan",
            resources:
              "Tim internal dengan budget Rp 500 juta untuk otomasi proses",
            kpis: ["Net Margin", "Operating Efficiency", "Cost per Unit"],
          },
        ],
        growth_opportunities: [
          {
            opportunity: "Ekspansi Digital",
            description:
              "Pengembangan platform digital untuk menjangkau customer base yang lebih luas",
            potential_roi: 320,
            investment: 2000000000,
            timeframe: "8-12 bulan",
            probability: 85,
            risk_level: "medium",
          },
        ],
        risk_factors: [
          {
            risk: "Kompetisi Pasar",
            description:
              "Meningkatnya persaingan dari pemain baru dengan model bisnis disruptif",
            probability: 60,
            impact: "medium",
            category: "Market Risk",
            mitigation:
              "Investasi dalam inovasi produk dan diferensiasi nilai proposisi",
            monitoring_kpi: "Market Share",
          },
        ],
        action_items: [
          {
            action: "Implementasi Sistem CRM Terintegrasi",
            description:
              "Mengoptimalkan customer lifetime value dan retention rate",
            priority: "high",
            timeframe: "short-term",
            owner: "Tim IT & Sales",
            due_date: "2024-09-30",
            kpi_impact: ["Customer Retention", "Revenue per Customer"],
          },
          {
            action: "Analisis Profitabilitas per Produk",
            description:
              "Mengidentifikasi produk dengan margin tertinggi untuk fokus strategis",
            priority: "medium",
            timeframe: "short-term",
            owner: "Tim Finance",
            due_date: "2024-08-15",
            kpi_impact: ["Product Margin", "Revenue Mix"],
          },
        ],
        performance_alerts: [
          {
            alert_type: "Growth Momentum",
            severity: "info",
            message:
              "Pertumbuhan pendapatan berada di atas target sebesar 4.2%",
            metric: "Revenue Growth",
            threshold: 15,
            current_value: 19.2,
            trigger_date: new Date().toISOString(),
          },
        ],
        recommendations: [
          {
            category: "Strategi Pertumbuhan",
            recommendation:
              "Alokasikan 15% dari cash flow untuk investasi dalam teknologi dan ekspansi pasar",
            rationale:
              "Momentum pertumbuhan yang kuat membutuhkan investasi berkelanjutan untuk mempertahankan trajectory",
            expected_impact: "Peningkatan revenue 25-30% dalam 12 bulan",
            implementation:
              "Bentuk task force lintas divisi untuk eksekusi inisiatif pertumbuhan",
            priority: "high",
            confidence: 87,
          },
        ],
        generated_at: new Date().toISOString(),
      },
      generated_at: new Date().toISOString(),
    };
  }

  // Get Comprehensive Analysis - Dummy Data
  async getComprehensiveAnalysis(
    timePeriod: "month" | "quarter" | "year" = "month"
  ): Promise<StrategicFinanceResponse> {
    // Return combined data from other methods
    const [kpis, health, cashFlow, insights] = await Promise.all([
      this.getStrategicKPIs(timePeriod),
      this.getFinancialHealth(timePeriod),
      this.getCashFlowAnalysis(timePeriod),
      this.getStrategicInsights(timePeriod),
    ]);

    return {
      success: true,
      kpis: kpis.kpis,
      financial_health: health.financial_health,
      cash_flow_analysis: cashFlow.cash_flow_analysis,
      strategic_insights: insights.strategic_insights,
      generated_at: new Date().toISOString(),
    };
  }

  // Get Dashboard Summary - Dummy Data
  async getDashboardSummary(
    _timePeriod: "month" | "quarter" | "year" = "month"
  ): Promise<DashboardSummary> {
    return {
      success: true,
      executive_summary:
        "🚨 PERINGATAN: Usaha kecil dalam kondisi kritis - revenue turun 25% jadi 1.5 juta/hari, rugi 87 ribu/hari, kas tinggal 2.9 bulan. Butuh tindakan cepat!",
      key_metrics: {
        revenue_growth: -25.0, // Turun 25%
        profit_margin: -5.8, // Rugi 5.8%
        cash_runway: 2.9, // 2.9 bulan
        burn_rate: 8500000, // 8.5 juta per bulan
      },
      health_score: {
        overall_score: 32, // Sangat rendah
        health_grade: "D", // Grade buruk
        risk_level: "critical", // Risiko sangat tinggi
      },
      alerts: [
        "🔴 DARURAT: Revenue turun 25% dari 2 juta/hari jadi 1.5 juta/hari",
        "🔴 KRITIS: Kas cuma 25 juta, habis dalam 2.9 bulan",
        "🔴 BAHAYA: Rugi 87 ribu setiap hari - setiap transaksi burn money",
        "⚠️ PERINGATAN: Burn rate 283 ribu/hari - terlalu boros untuk revenue segini",
      ],
      recommendations: [
        "🏃‍♂️ SEGERA: Kurangi pengeluaran harian dari 283rb jadi 150rb",
        "💰 URGENT: Cari modal tambahan 15-20 juta atau tutup sementara",
        "🎯 PRIORITAS: Jual produk margin tinggi, stop produk yang merugi",
        "🤝 AKSI: Nego supplier untuk bayar nanti, focus naikin penjualan",
      ],
      generated_at: new Date().toISOString(),
    };
  }

  // Submit Custom Analysis Request - Dummy Data
  async submitCustomAnalysis(
    request: CustomAnalysisRequest
  ): Promise<StrategicFinanceResponse> {
    // Return appropriate dummy data based on request type
    switch (request.analysis_type) {
      case "kpis":
        return this.getStrategicKPIs(request.time_period);
      case "health":
        return this.getFinancialHealth(request.time_period);
      case "cash_flow":
        return this.getCashFlowAnalysis(request.time_period);
      case "insights":
        return this.getStrategicInsights(request.time_period);
      default:
        return this.getComprehensiveAnalysis(request.time_period);
    }
  }

  // Health Check - Dummy Data
  async healthCheck(): Promise<{
    success: boolean;
    status: string;
    message: string;
    timestamp: string;
  }> {
    return {
      success: true,
      status: "healthy",
      message: "Strategic Finance service is operational",
      timestamp: new Date().toISOString(),
    };
  }

  // Utility Methods

  // Format currency values
  static formatCurrency(value: number, currency: string = "IDR"): string {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  }

  // Format percentage values
  static formatPercentage(value: number, decimals: number = 1): string {
    return `${value.toFixed(decimals)}%`;
  }

  // Format numbers with K/M suffixes
  static formatNumber(value: number): string {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}K`;
    }
    return value.toFixed(0);
  }

  // Get trend icon based on trend direction
  static getTrendIcon(trend: "up" | "down" | "stable"): "📈" | "📉" | "➡️" {
    switch (trend) {
      case "up":
        return "📈";
      case "down":
        return "📉";
      default:
        return "➡️";
    }
  }

  // Get status color based on health status
  static getStatusColor(status: string): string {
    switch (status) {
      case "excellent":
        return "#10B981"; // green
      case "good":
        return "#3B82F6"; // blue
      case "fair":
        return "#F59E0B"; // yellow
      case "poor":
        return "#EF4444"; // red
      case "critical":
        return "#DC2626"; // dark red
      default:
        return "#6B7280"; // gray
    }
  }

  // Calculate time period label - Indonesian
  static getTimePeriodLabel(timePeriod: string): string {
    switch (timePeriod) {
      case "month":
        return "Bulan Ini";
      case "quarter":
        return "Kuartal Ini";
      case "year":
        return "Tahun Ini";
      default:
        return "Periode Ini";
    }
  }
}

// Export singleton instance and class
export const strategicFinanceService = new StrategicFinanceService();
export { StrategicFinanceService };
export default strategicFinanceService;
