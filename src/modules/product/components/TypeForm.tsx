import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function TypeForm({
  name,
  setName,
  onSubmit,
  loading,
  isEdit,
}: {
  name: string;
  setName: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
  isEdit?: boolean;
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-2">
        <label htmlFor="type-name" className="text-white">
          Type Name
        </label>
        <Input
          id="type-name"
          className="bg-gray-800 text-white border-gray-700"
          placeholder="Type Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
      >
        {loading ? "Saving..." : isEdit ? "Update Type" : "Add Type"}
      </Button>
    </form>
  );
}
