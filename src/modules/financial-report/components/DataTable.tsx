import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Package, Edit3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Income, Expenses, IncomeCategory, ExpensesCategory } from "../types";
import { Product } from "../../product/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Ellipsis } from "lucide-react";

interface DataTableProps {
  activeTab: "income" | "expenses";
  incomes: Income[];
  expenses: Expenses[];
  incomeCategories: IncomeCategory[];
  expensesCategories: ExpensesCategory[];
  products: Product[];
  formatCurrency: (amount: number) => string;
  onAdd: () => void;
  onEdit: (item: Income | Expenses) => void;
  onDelete: (id: number) => void;
  loading: boolean;
}

export default function DataTable({
  activeTab,
  incomes,
  expenses,
  incomeCategories,
  expensesCategories,
  products,
  formatCurrency,
  onAdd,
  onEdit,
  onDelete,
  loading,
}: DataTableProps) {
  const currentData = activeTab === "income" ? incomes : expenses;

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-white">
          {activeTab === "income" ? "Income" : "Expenses"} List
        </h2>
        <Button
          onClick={onAdd}
          className="bg-blue-600 hover:bg-blue-700 text-white"
          disabled={loading}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add {activeTab === "income" ? "Income" : "Expense"}
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left p-3 text-white font-medium">Name</th>
              <th className="text-left p-3 text-white font-medium">Date</th>
              <th className="text-left p-3 text-white font-medium">Category</th>
              <th className="text-left p-3 text-white font-medium">Product</th>
              <th className="text-left p-3 text-white font-medium">
                Description
              </th>
              <th className="text-left p-3 text-white font-medium">Amount</th>
              <th className="text-left p-3 text-white font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentData.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-white/60">
                  No {activeTab} data available
                </td>
              </tr>
            ) : (
              currentData.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-white/5 hover:bg-white/5"
                >
                  <td className="p-3 text-white">{item.name}</td>
                  <td className="p-3 text-white">{item.date}</td>
                  <td className="p-3 text-white">
                    <span className="px-2 py-1 rounded-full text-xs bg-blue-500/20 text-blue-300">
                      {activeTab === "income"
                        ? incomeCategories.find(
                            (c) => c.id === (item as Income).category_id
                          )?.name || "Unknown"
                        : expensesCategories.find(
                            (c) => c.id === (item as Expenses).category_id
                          )?.name || "Unknown"}
                    </span>
                  </td>
                  <td className="p-3 text-white">
                    {item.product_id ? (
                      <Badge variant="secondary" className="bg-blue-500/20 text-blue-300 text-xs">
                        <Package className="w-3 h-3 mr-1" />
                        {products.find(p => p.id === item.product_id)?.name || "Unknown Product"}
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="bg-gray-500/20 text-gray-400 text-xs">
                        <Edit3 className="w-3 h-3 mr-1" />
                        Manual Entry
                      </Badge>
                    )}
                  </td>
                  <td className="p-3 text-white">{item.description}</td>
                  <td
                    className={`p-3 font-semibold ${
                      activeTab === "income" ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {formatCurrency(item.amount)}
                  </td>
                  <td className="p-3">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          className="text-white hover:bg-white/10"
                          disabled={loading}
                        >
                          <Ellipsis className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="start"
                        className="bg-gray-800 border-white/20"
                      >
                        <DropdownMenuGroup>
                          <DropdownMenuItem
                            className="text-white hover:bg-white/10"
                            onClick={() => onEdit(item)}
                          >
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-red-400 hover:bg-red-500/10"
                            onClick={() => onDelete(item.id)}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
