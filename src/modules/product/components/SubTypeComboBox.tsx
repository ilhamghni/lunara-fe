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
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { createType } from "../api/type.api";
import { createSubType } from "../api/sub-type.api";

type Category = {
  id: number;
  name: string;
};

export function SubTypeCombobox({
  categories,
  activeTab,
  value,
  typeID,
  onChange,
  onRefresh,
}: {
  categories: Category[];
  onRefresh: () => void;
  activeTab: "type" | "subtype";
  value: string | null;
  onChange: (value: string) => void;
  typeID: number;
}) {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);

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
        type_id: typeID,
      };

      if (activeTab === "subtype") {
        await createSubType(categoryData);
        toast.success("type category created successfully");
      }

      //   else {
      //     await createSubType(categoryData, );
      //     toast.success("sub type category created successfully");
      //   }

      // Tambahkan ke state categories

      // Pilih kategori yang baru saja ditambahkan
      // onChange(newCategory.id.toString());

      // Reset input dan tutup popover
      setInputValue("");
      setOpen(false);
      onRefresh();
    } catch (error) {
      console.error("Error creating type/sub-type:", error);
      toast.error("Failed to create type/sub-type");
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
          className="w-full justify-between bg-black/20 border-white/20 text-white placeholder-gray-400 focus:border-purple-500/50 resize-none transition-all duration-300"
        >
          <span>
            {selectedCategory ? selectedCategory.name : "Pilih Kategori"}
          </span>

          <div className="flex items-center gap-1">
            {selectedCategory && (
              <span
                role="button"
                tabIndex={0}
                onClick={(e) => {
                  e.stopPropagation(); // supaya ga buka popover
                  onChange("");
                }}
                className="cursor-pointer hover:text-red-400"
              >
                ✕
              </span>
            )}
            <ChevronsUpDown className="h-4 w-4 shrink-0 text-black" />
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0 bg-blue text-black border-white/20">
        <Command className="bg-white border-white/20 backdrop-blur-sm">
          <CommandInput
            placeholder="Cari atau tambahkan kategori..."
            className="placeholder:text-black/40 min-w-[250px]"
            value={inputValue}
            onValueChange={(val) => setInputValue(val)}
          />
          <CommandEmpty className="bg-gray-200/95 border-white/20 backdrop-blur-sm">
            {inputValue.trim() !== "" &&
              !categories.some(
                (cat) =>
                  cat.name.toLowerCase() === inputValue.trim().toLowerCase()
              ) && (
                <button
                  onClick={handleAdd}
                  disabled={loading}
                  className="flex items-center space-x-2 py-2 px-3 hover:bg-white/10 w-full text-left disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                  <span>
                    {loading ? "Menambahkan..." : `Add “${inputValue}”`}
                  </span>
                </button>
              )}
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
                className="hover:bg-gray-200 text-black"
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
            {inputValue.trim() !== "" &&
              !categories.some(
                (cat) =>
                  cat.name.toLowerCase() === inputValue.trim().toLowerCase()
              ) && (
                <button
                  onClick={handleAdd}
                  disabled={loading}
                  className="flex items-center space-x-2 py-2 px-3 hover:bg-white/10 w-full text-left disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                  <span>
                    {loading ? "Menambahkan..." : `Add “${inputValue}”`}
                  </span>
                </button>
              )}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
