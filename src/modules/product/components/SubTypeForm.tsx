import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Type } from "../types";

export default function SubTypeForm({
  name,
  setName,
  typeId,
  setTypeId,
  types,
  onSubmit,
  loading,
  isEdit,
}: {
  name: string;
  setName: (v: string) => void;
  typeId: number;
  setTypeId: (v: number) => void;
  types: Type[];
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
  isEdit?: boolean;
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-2">
        <label htmlFor="subtype-name" className="text-white">
          Sub Type Name
        </label>
        <Input
          id="subtype-name"
          className="bg-gray-800 text-white border-gray-700"
          placeholder="Sub Type Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor="parent-type" className="text-white">
          Parent Type
        </label>
        <Select
          value={typeId ? String(typeId) : undefined}
          onValueChange={(value) => setTypeId(Number(value))}
        >
          <SelectTrigger className="bg-gray-800 text-white border-gray-700">
            <SelectValue placeholder="Select Type" />
          </SelectTrigger>
          <SelectContent>
            {types
              .filter((t) => !t.deleted_at)
              .map((type) => (
                <SelectItem key={type.id} value={String(type.id)}>
                  {type.name}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
      </div>
      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
      >
        {loading ? "Saving..." : isEdit ? "Update Sub Type" : "Add Sub Type"}
      </Button>
    </form>
  );
}
