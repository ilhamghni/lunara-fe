interface TabNavigationProps {
  activeTab: "income" | "expenses";
  setActiveTab: (tab: "income" | "expenses") => void;
}

export default function TabNavigation({
  activeTab,
  setActiveTab,
}: TabNavigationProps) {
  return (
    <div className="flex space-x-1 bg-purple-50 border border-purple-200 rounded-lg p-1 mb-4 sm:mb-6 w-full sm:w-fit shadow-sm">
      <button
        onClick={() => setActiveTab("expenses")}
        className={`flex-1 sm:flex-none px-4 sm:px-6 py-2 rounded-md text-xs sm:text-sm font-medium transition-all duration-200 ${
          activeTab === "expenses"
            ? "bg-red-500 text-white shadow-md"
            : "text-gray-600 hover:bg-red-50 hover:text-red-600"
        }`}
      >
        Pengeluaran
      </button>
      <button
        onClick={() => setActiveTab("income")}
        className={`flex-1 sm:flex-none px-4 sm:px-6 py-2 rounded-md text-xs sm:text-sm font-medium transition-all duration-200 ${
          activeTab === "income"
            ? "bg-green-500 text-white shadow-md"
            : "text-gray-600 hover:bg-green-50 hover:text-green-600"
        }`}
      >
        Pemasukan
      </button>
    </div>
  );
}
