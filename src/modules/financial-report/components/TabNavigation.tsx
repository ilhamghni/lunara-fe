interface TabNavigationProps {
  activeTab: "income" | "expenses";
  setActiveTab: (tab: "income" | "expenses") => void;
}

export default function TabNavigation({
  activeTab,
  setActiveTab,
}: TabNavigationProps) {
  return (
    <div className="flex space-x-1 bg-white/10 rounded-lg p-1 mb-4 sm:mb-6 w-full sm:w-fit">
      <button
        onClick={() => setActiveTab("expenses")}
        className={`flex-1 sm:flex-none px-4 sm:px-6 py-2 rounded-md text-xs sm:text-sm font-medium transition-all duration-200 ${
          activeTab === "expenses"
            ? "bg-white text-gray-900"
            : "text-white hover:bg-white/10"
        }`}
      >
        Pengeluaran
      </button>
      <button
        onClick={() => setActiveTab("income")}
        className={`flex-1 sm:flex-none px-4 sm:px-6 py-2 rounded-md text-xs sm:text-sm font-medium transition-all duration-200 ${
          activeTab === "income"
            ? "bg-white text-gray-900"
            : "text-white hover:bg-white/10"
        }`}
      >
        Pemasukan
      </button>
    </div>
  );
}
