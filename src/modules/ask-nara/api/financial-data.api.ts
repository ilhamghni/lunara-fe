import { FinancialData } from "../types";

// Mock data service - in real implementation, this would fetch from API
export const getFinancialData = (): FinancialData => {
  return {
    dailyInsights: {
      cashPosition: 25000000,
      dailyBurnRate: 283000,
      runway: 88, // days
      profitMargin: 29,
      revenueGrowth: -25, // negative growth
      alertCount: 2,
    },
    kpiData: {
      revenueGrowth: 2500000,
      netProfitMargin: 29,
      cashBalance: 25000000,
      burnRate: 8500000,
      lastMonthRevenue: 2000000,
      currentRevenue: 1500000,
    },
    chartData: {
      revenue: [
        { month: "Jan", revenue: 1200000, forecast: 1320000, expenses: 800000 },
        { month: "Feb", revenue: 1500000, forecast: 1650000, expenses: 900000 },
        {
          month: "Mar",
          revenue: 1800000,
          forecast: 1980000,
          expenses: 1100000,
        },
        {
          month: "Apr",
          revenue: 2000000,
          forecast: 2200000,
          expenses: 1200000,
        },
        {
          month: "Mei",
          revenue: 1500000,
          forecast: 1650000,
          expenses: 1050000,
        },
      ],
      cashFlow: [
        {
          month: "Jan",
          operating: 400000,
          investing: -100000,
          financing: 50000,
        },
        {
          month: "Feb",
          operating: 600000,
          investing: -150000,
          financing: 75000,
        },
        {
          month: "Mar",
          operating: 700000,
          investing: -200000,
          financing: 100000,
        },
        {
          month: "Apr",
          operating: 800000,
          investing: -120000,
          financing: 60000,
        },
        {
          month: "Mei",
          operating: 450000,
          investing: -105000,
          financing: 52500,
        },
      ],
      expenses: [
        {
          category: "Operasional",
          amount: 3400000,
          percentage: 40,
          trend: "stable",
        },
        { category: "SDM", amount: 2550000, percentage: 30, trend: "up" },
        {
          category: "Teknologi",
          amount: 1275000,
          percentage: 15,
          trend: "stable",
        },
        {
          category: "Pemasaran",
          amount: 1275000,
          percentage: 15,
          trend: "down",
        },
      ],
    },
  };
};

export const useFinancialData = () => {
  // In real implementation, this could be a hook that fetches data from API
  // and manages loading states, error handling, etc.
  return {
    data: getFinancialData(),
    loading: false,
    error: null,
    refetch: () => getFinancialData(),
  };
};
