"use client";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Check, Plus, ChevronsUpDown } from "lucide-react";
import { useState } from "react";
import { createIncomeCategory } from "../api/income.api";
import { createExpensesCategory } from "../api/expense.api";
import { toast } from "sonner";

type Category = {
  id: number;
  name: string;
};

export function CategoryCombobox({
  categories,
  activeTab,
  value,
  onChange,
  onRefresh,
}: {
  categories: Category[];
  onRefresh: () => void;
  activeTab: "income" | "expenses";
  value: string | null;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(true);

  const selectedCategory = categories.find((c) => c.id.toString() === value);

  const filtered = categories.filter((cat) =>
    cat.name.toLowerCase().includes(inputValue.toLowerCase())
  );

  const handleAdd = async () => {
    if (!inputValue.trim()) return;

    try {
      setLoading(true);

      const categoryData = {
        name: inputValue.trim(),
      };

      let newCategory;

      if (activeTab === "income") {
        newCategory = await createIncomeCategory(categoryData);
        toast.success("Income category created successfully");
      } else {
        newCategory = await createExpensesCategory(categoryData);
        toast.success("Expense category created successfully");
      }

      // Tambahkan ke state categories

      // Pilih kategori yang baru saja ditambahkan
      // onChange(newCategory.id.toString());

      // Reset input dan tutup popover
      setInputValue("");
      setOpen(false);
      onRefresh();
    } catch (error) {
      console.error("Error creating category:", error);
      toast.error("Failed to create category");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between bg-black/20 border-white/20 text-white hover:bg-white/10"
        >
          {selectedCategory ? selectedCategory.name : "Select category"}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 text-white/60" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0 bg-blue text-white border-white/20">
        <Command className="bg-gray-600/95 border-white/20 backdrop-blur-sm">
          <CommandInput
            placeholder="Search or add category..."
            className="placeholder:text-white/40"
            value={inputValue}
            onValueChange={(val) => setInputValue(val)}
          />
          <CommandEmpty className="bg-gray-200/95 border-white/20 backdrop-blur-sm">
            <button
              onClick={handleAdd}
              className="flex items-center space-x-2 py-2 px-3 hover:bg-white/10 w-full text-left"
            >
              <Plus className="w-4 h-4" />
              <span>Add “{inputValue}”</span>
            </button>
          </CommandEmpty>
          <CommandGroup>
            {filtered.map((category) => (
              <CommandItem
                key={category.id}
                value={category.name}
                onSelect={() => {
                  onChange(category.id.toString());
                  setInputValue("");
                  setOpen(false);
                }}
                className="hover:bg-white/10 text-white"
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    category.id.toString() === value
                      ? "opacity-100"
                      : "opacity-0"
                  )}
                />
                {category.name}
              </CommandItem>
            ))}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
