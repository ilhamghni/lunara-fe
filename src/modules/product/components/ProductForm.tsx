import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductCreateInput, Type, SubType } from "../types";
import React, { useMemo } from "react";

export default function ProductForm({
  form,
  setForm,
  types,
  subTypes,
  onSubmit,
  loading,
  onShowTypeModal,
  onShowSubTypeModal,
  isEdit,
}: {
  form: ProductCreateInput;
  setForm: (f: ProductCreateInput) => void;
  types: Type[];
  subTypes: SubType[];
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
  error?: string | null;
  onShowTypeModal: () => void;
  onShowSubTypeModal: () => void;
  isEdit?: boolean;
}) {
  const filteredSubTypes = useMemo(
    () => subTypes.filter((st) => st.type_id === form.type_id),
    [subTypes, form.type_id]
  );

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-2">
        <label
          htmlFor="product-name"
          className="text-sm font-medium text-white"
        >
          Product Name
        </label>
        <Input
          id="product-name"
          className="bg-gray-800 text-white border-gray-700"
          placeholder="Product Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
      </div>

      <div className="grid gap-2">
        <label htmlFor="price" className="text-sm font-medium text-white">
          Price
        </label>
        <Input
          id="price"
          className="bg-gray-800 text-white border-gray-700"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
          required
        />
      </div>

      <div className="grid gap-2">
        <label htmlFor="cost" className="text-sm font-medium text-white">
          Cost
        </label>
        <Input
          id="cost"
          className="bg-gray-800 text-white border-gray-700"
          type="number"
          placeholder="Cost"
          value={form.cost}
          onChange={(e) => setForm({ ...form, cost: Number(e.target.value) })}
          required
        />
      </div>

      <div className="flex items-center gap-2">
        <div className="flex-1">
          <label className="text-sm font-medium text-white block mb-2">
            Type
          </label>
          <Select
            value={form.type_id ? String(form.type_id) : undefined}
            onValueChange={(value) =>
              setForm({
                ...form,
                type_id: value ? Number(value) : 0,
                sub_type_id: undefined,
              })
            }
          >
            <SelectTrigger className="w-full bg-gray-800 text-white border-gray-700">
              <SelectValue placeholder="Select Type" />
            </SelectTrigger>
            <SelectContent>
              {types.map((type) => (
                <SelectItem key={type.id} value={String(type.id)}>
                  {type.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button
          type="button"
          size="sm"
          className="h-9 mt-8 bg-gray-800 text-white border border-gray-700 hover:bg-gray-700"
          onClick={onShowTypeModal}
        >
          + Type
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex-1">
          <label className="text-sm font-medium text-white block mb-2">
            Sub Type
          </label>
          <Select
            value={form.sub_type_id ? String(form.sub_type_id) : undefined}
            onValueChange={(value) =>
              setForm({
                ...form,
                sub_type_id: value ? Number(value) : undefined,
              })
            }
          >
            <SelectTrigger className="w-full bg-gray-800 text-white border-gray-700">
              <SelectValue placeholder="Select Sub Type (optional)" />
            </SelectTrigger>
            <SelectContent>
              {filteredSubTypes.map((sub) => (
                <SelectItem key={sub.id} value={String(sub.id)}>
                  {sub.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button
          type="button"
          size="sm"
          className="h-9 mt-8 bg-gray-800 text-white border border-gray-700 hover:bg-gray-700"
          onClick={onShowSubTypeModal}
        >
          + Sub Type
        </Button>
      </div>

      <div className="flex gap-4">
        <label className="text-white flex items-center gap-2">
          <input
            type="checkbox"
            checked={form.is_service}
            onChange={(e) => setForm({ ...form, is_service: e.target.checked })}
            className="rounded"
          />
          Service
        </label>
        <label className="text-white flex items-center gap-2">
          <input
            type="checkbox"
            checked={form.is_processed}
            onChange={(e) =>
              setForm({ ...form, is_processed: e.target.checked })
            }
            className="rounded"
          />
          Processed
        </label>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
      >
        {loading ? "Saving..." : isEdit ? "Update Product" : "Add Product"}
      </Button>
    </form>
  );
}
