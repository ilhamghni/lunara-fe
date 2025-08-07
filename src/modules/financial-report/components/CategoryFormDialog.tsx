import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import CategoryForm from "./CategoryForm";

interface CategoryFormDialogProps {
  name: string;
  setName: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
  isEdit?: boolean;
  onClose: () => void;
  type: "income" | "expenses";
  open: boolean;
}

export default function CategoryFormDialog(props: CategoryFormDialogProps) {
  return (
    <Dialog open={props.open} onOpenChange={props.onClose}>
      <DialogContent className="bg-gray-900 border-white/20 text-white sm:max-w-[425px] mx-4 sm:mx-auto max-w-[calc(100vw-2rem)]">
        <DialogHeader>
          <DialogTitle className="text-sm sm:text-base">
            {props.isEdit ? "Edit" : "Tambah"} Kategori{" "}
            {props.type === "income" ? "Pemasukan" : "Pengeluaran"}
          </DialogTitle>
          <DialogDescription className="text-white/60 text-xs sm:text-sm">
            {props.isEdit
              ? "Perbarui informasi kategori"
              : "Buat kategori baru"}
          </DialogDescription>
        </DialogHeader>
        <CategoryForm
          name={props.name}
          setName={props.setName}
          onSubmit={props.onSubmit}
          loading={props.loading}
          isEdit={props.isEdit}
        />
      </DialogContent>
    </Dialog>
  );
}
