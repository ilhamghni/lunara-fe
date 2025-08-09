"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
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
import { Check, ChevronsUpDown, Plus, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { IncomeCategory, ExpensesCategory } from "../types";

interface CategoryComboboxProps {
  value: string;
  onValueChange: (value: string) => void;
  categories: (IncomeCategory | ExpensesCategory)[];
  type: "income" | "expenses";
  placeholder?: string;
  onAddNew?: () => void;
  className?: string;
  onRefresh?: () => Promise<void>;
}

export function CategoryCombobox({
  value,
  onValueChange,
  categories,
  type,
  placeholder = "Pilih kategori...",
  onAddNew,
  className,
  onRefresh,
}: CategoryComboboxProps) {
  const [open, setOpen] = useState(false);

  const selectedCategory = categories.find(
    (category) => category.id.toString() === value
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn(
            "w-full justify-between bg-white border-purple-200 text-gray-800 hover:bg-purple-50 text-sm sm:text-base",
            className
          )}
        >
          <span className="truncate">
            {selectedCategory ? selectedCategory.name : placeholder}
          </span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0 bg-white border-purple-200 shadow-lg">
        <Command>
          <CommandInput
            placeholder={`Cari kategori ${
              type === "income" ? "pemasukan" : "pengeluaran"
            }...`}
            className="text-gray-800 text-sm"
          />
          <CommandEmpty className="text-gray-600 text-sm py-4 px-2">
            Kategori tidak ditemukan.
          </CommandEmpty>
          <CommandGroup>
            {categories.map((category) => (
              <CommandItem
                key={category.id}
                value={category.name}
                onSelect={() => {
                  onValueChange(
                    category.id.toString() === value
                      ? ""
                      : category.id.toString()
                  );
                  setOpen(false);
                }}
                className="text-gray-800 hover:bg-purple-50 cursor-pointer text-sm"
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    value === category.id.toString()
                      ? "opacity-100"
                      : "opacity-0"
                  )}
                />
                <span className="truncate">{category.name}</span>
              </CommandItem>
            ))}
            {onAddNew && (
              <>
                <div className="border-t border-purple-200 my-1" />
                {onRefresh && (
                  <CommandItem
                    onSelect={() => {
                      setOpen(false);
                      onRefresh();
                    }}
                    className="text-green-600 hover:bg-green-50 cursor-pointer text-sm"
                  >
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Refresh kategori
                  </CommandItem>
                )}
                <CommandItem
                  onSelect={() => {
                    setOpen(false);
                    onAddNew();
                  }}
                  className="text-purple-600 hover:bg-purple-50 cursor-pointer text-sm"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Tambah kategori baru
                </CommandItem>
              </>
            )}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
