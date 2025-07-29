"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Ellipsis,
  Plus,
  TrendingDown,
  TrendingUp,
  Calendar,
} from "lucide-react";

// Types
interface Transaction {
  id: number;
  date: string;
  category: string;
  description: string;
  amount: number;
}

interface Expense extends Transaction {
  paymentMethod: string;
}

interface Income extends Transaction {
  customer: string;
}

interface ExpenseData {
  [period: string]: Expense[];
}

interface IncomeData {
  [period: string]: Income[];
}

interface FormData {
  date: string;
  category: string;
  description: string;
  amount: string;
  paymentMethod: string;
  customer: string;
}

type TabType = "expenses" | "income";

type ExpenseCategory =
  | "Operational"
  | "Utilities"
  | "Production"
  | "Marketing"
  | "Administration";
type IncomeCategory = "Product Sales" | "Service" | "Investment" | "Others";
type PaymentMethod = "Cash" | "Bank Transfer" | "Credit Card" | "E-Wallet";

const ExpenseIncomeTracker: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>("expenses");
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);

  // Sample data for expenses grouped by time period
  const [expenses] = useState<ExpenseData>({
    "July 2025": [
      {
        id: 1,
        date: "2025-07-28",
        category: "Operational",
        description: "Office supplies purchase",
        amount: 350000,
        paymentMethod: "Bank Transfer",
      },
      {
        id: 2,
        date: "2025-07-26",
        category: "Utilities",
        description: "Electricity bill for January",
        amount: 1200000,
        paymentMethod: "Cash",
      },
    ],
    "June 2025": [
      {
        id: 3,
        date: "2025-06-29",
        category: "Production",
        description: "Raw materials purchase",
        amount: 2500000,
        paymentMethod: "Bank Transfer",
      },
      {
        id: 4,
        date: "2025-06-28",
        category: "Marketing",
        description: "Facebook Ads campaign",
        amount: 800000,
        paymentMethod: "Credit Card",
      },
    ],
  });

  // Sample data for income grouped by time period
  const [income] = useState<IncomeData>({
    "July 2025": [
      {
        id: 1,
        date: "2025-07-25",
        category: "Product Sales",
        description: "Product Sales A",
        amount: 5000000,
        customer: "PT. ABC",
      },
      {
        id: 2,
        date: "2025-07-24",
        category: "Service",
        description: "Business consultation",
        amount: 3000000,
        customer: "CV. XYZ",
      },
    ],
    "June 2025": [
      {
        id: 3,
        date: "2025-06-29",
        category: "Product Sales",
        description: "Product Sales B",
        amount: 7500000,
        customer: "PT. DEF",
      },
      {
        id: 4,
        date: "2025-06-28",
        category: "Investment",
        description: "Stock investment return",
        amount: 2000000,
        customer: "Bank Mandiri",
      },
    ],
  });

  const [formData, setFormData] = useState<FormData>({
    date: "",
    category: "",
    description: "",
    amount: "",
    paymentMethod: "",
    customer: "",
  });

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const calculateTotalByPeriod = (data: ExpenseData | IncomeData): number => {
    return Object.values(data)
      .flat()
      .reduce((total, item) => total + item.amount, 0);
  };

  const calculatePeriodTotal = (periodData: Expense[] | Income[]): number => {
    return periodData.reduce((total, item) => total + item.amount, 0);
  };

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement> | React.MouseEvent<HTMLButtonElement>
  ): void => {
    e.preventDefault();
    // Logic to add new entry would go here
    setFormData({
      date: "",
      category: "",
      description: "",
      amount: "",
      paymentMethod: "",
      customer: "",
    });
    setIsDialogOpen(false);
  };

  const currentData: ExpenseData | IncomeData =
    activeTab === "expenses" ? expenses : income;
  const totalAmount: number = calculateTotalByPeriod(currentData);

  return (
    <div className="pl-10 p-6 z-10 relative">
      <div className="flex flex-row justify-between items-center mb-8 space-x-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-4xl font-bold text-white">
            {activeTab === "expenses" ? "Expenses" : "Income"} &
            Financial Report
          </h1>
          <p className="text-white/60 text-sm mt-2">
            Manage and monitor your business {activeTab} with categorization
            based on time periods.
          </p>
          <p className="text-white mt-3">
            Data organized by month for easier and more accurate analysis.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm">Total Income</p>
              <p className="text-2xl font-bold text-green-400">
                {formatCurrency(calculateTotalByPeriod(income))}
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-400" />
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm">Total Expenses</p>
              <p className="text-2xl font-bold text-red-400">
                {formatCurrency(calculateTotalByPeriod(expenses))}
              </p>
            </div>
            <TrendingDown className="h-8 w-8 text-red-400" />
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm">Net Profit</p>
              <p
                className={`text-2xl font-bold ${
                  calculateTotalByPeriod(income) -
                    calculateTotalByPeriod(expenses) >=
                  0
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {formatCurrency(
                  calculateTotalByPeriod(income) -
                    calculateTotalByPeriod(expenses)
                )}
              </p>
            </div>
            <Calendar className="h-8 w-8 text-blue-400" />
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg p-1 mb-6 w-fit">
        <button
          onClick={() => setActiveTab("expenses")}
          className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
            activeTab === "expenses"
              ? "bg-white text-gray-900"
              : "text-white hover:bg-white/10"
          }`}
        >
          Expenses
        </button>
        <button
          onClick={() => setActiveTab("income")}
          className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
            activeTab === "income"
              ? "bg-white text-gray-900"
              : "text-white hover:bg-white/10"
          }`}
        >
          Income
        </button>
      </div>

      {/* Add Entry Dialog */}
      {isDialogOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-white/20 rounded-lg p-6 w-full max-w-md mx-4 text-white">
            <div className="mb-4">
              <h3 className="text-lg font-semibold">
                Add New{" "}
                {activeTab === "expenses" ? "Expense" : "Income"}
              </h3>
              <p className="text-white/60 text-sm mt-1">
                Fill out the form below to add a new {activeTab}.
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white"
                    required
                  >
                    <option value="">Choose Category</option>
                    {activeTab === "expenses" ? (
                      <>
                        <option value="Operational">Operational</option>
                        <option value="Utilities">Utilities</option>
                        <option value="Production">Production</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Administration">Administration</option>
                      </>
                    ) : (
                      <>
                        <option value="Product Sales">
                          Product Sales
                        </option>
                        <option value="Service">Service</option>
                        <option value="Investment">Investment</option>
                        <option value="Others">Others</option>
                      </>
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Description
                </label>
                <textarea
                  placeholder="Enter description"
                  value={formData.description}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white h-20 resize-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Amount (IDR)
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    value={formData.amount}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFormData({ ...formData, amount: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    {activeTab === "expenses"
                      ? "Payment Method"
                      : "Customer"}
                  </label>
                  {activeTab === "expenses" ? (
                    <select
                      value={formData.paymentMethod}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                        setFormData({
                          ...formData,
                          paymentMethod: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white"
                      required
                    >
                      <option value="">Select Method</option>
                      <option value="Cash">Cash</option>
                      <option value="Bank Transfer">Bank Transfer</option>
                      <option value="Credit Card">Credit Card</option>
                      <option value="E-Wallet">E-Wallet</option>
                    </select>
                  ) : (
                    <input
                      placeholder="Customer/client name"
                      value={formData.customer}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setFormData({ ...formData, customer: e.target.value })
                      }
                      className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white"
                      required
                    />
                  )}
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsDialogOpen(false)}
                  className="flex-1 px-4 py-2 border border-white/20 text-white rounded-md hover:bg-white/10 transition-all duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-all duration-200"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Data Tables Grouped by Time Period */}
      <div className="flex flex-col space-y-14">
        {Object.entries(currentData).map(
          ([period, periodData]: [string, Expense[] | Income[]]) => (
            <div key={period} className="flex flex-col space-y-4">
              <div className="flex flex-row justify-between">
                <div>
                  <p className="text-2xl font-semibold text-white">{period}</p>
                  <p className="text-white/60 text-sm mt-1">
                    Total:{" "}
                    <span
                      className={`font-semibold ${
                        activeTab === "expenses"
                          ? "text-red-400"
                          : "text-green-400"
                      }`}
                    >
                      {formatCurrency(calculatePeriodTotal(periodData))}
                    </span>
                  </p>
                </div>
                <Button
                  onClick={() => setIsDialogOpen(true)}
                  className="bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 hover:text-gray-300 transition-all duration-200"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add{" "}
                  {activeTab === "expenses" ? "Expense" : "Income"}
                </Button>
              </div>

              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left p-4 text-white font-medium">
                          Date
                        </th>
                        <th className="text-left p-4 text-white font-medium">
                          Category
                        </th>
                        <th className="text-left p-4 text-white font-medium">
                          Description
                        </th>
                        <th className="text-left p-4 text-white font-medium">
                          Amount
                        </th>
                        <th className="text-left p-4 text-white font-medium">
                          {activeTab === "expenses"
                            ? "Payment Method"
                            : "Customer"}
                        </th>
                        <th className="text-left p-4 text-white font-medium"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {periodData.map((item: Expense | Income) => (
                        <tr
                          key={item.id}
                          className="border-b border-white/5 hover:bg-white/5"
                        >
                          <td className="p-4 text-white">{item.date}</td>
                          <td className="p-4 text-white">
                            <span className="px-2 py-1 rounded-full text-xs bg-blue-500/20 text-blue-300">
                              {item.category}
                            </span>
                          </td>
                          <td className="p-4 text-white">{item.description}</td>
                          <td
                            className={`p-4 font-semibold ${
                              activeTab === "expenses"
                                ? "text-red-400"
                                : "text-green-400"
                            }`}
                          >
                            {formatCurrency(item.amount)}
                          </td>
                          <td className="p-4 text-white">
                            {activeTab === "expenses"
                              ? (item as Expense).paymentMethod
                              : (item as Income).customer}
                          </td>
                          <td className="p-4">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="ghost"
                                  className="text-white hover:bg-white/10"
                                >
                                  <Ellipsis className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent
                                align="start"
                                className="bg-gray-800 border-white/20"
                              >
                                <DropdownMenuGroup>
                                  <DropdownMenuItem className="text-white hover:bg-white/10">
                                    Edit
                                  </DropdownMenuItem>
                                  <DropdownMenuItem className="text-red-400 hover:bg-red-500/10">
                                    Delete
                                  </DropdownMenuItem>
                                </DropdownMenuGroup>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default ExpenseIncomeTracker;