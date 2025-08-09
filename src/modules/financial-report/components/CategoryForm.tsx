import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function CategoryForm({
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
        <label
          htmlFor="category-name"
          className="text-gray-800 text-sm sm:text-base font-medium"
        >
          Nama Kategori
        </label>
        <Input
          id="category-name"
          className="bg-white text-gray-800 border-purple-200 focus:border-purple-400 text-sm sm:text-base"
          placeholder="Nama Kategori"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-purple-600 hover:bg-purple-700 text-white text-sm sm:text-base py-2 sm:py-3"
      >
        {loading
          ? "Menyimpan..."
          : isEdit
          ? "Perbarui Kategori"
          : "Tambah Kategori"}
      </Button>
    </form>
  );
}
