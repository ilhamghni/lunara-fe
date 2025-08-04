interface TabNavigationProps {
  activeTab: "income" | "expenses";
  setActiveTab: (tab: "income" | "expenses") => void;
}

export default function TabNavigation({
  activeTab,
  setActiveTab,
}: TabNavigationProps) {
  return (
    <div className="flex space-x-1 bg-white/10 rounded-lg p-1 mb-6 w-fit">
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
  );
}
