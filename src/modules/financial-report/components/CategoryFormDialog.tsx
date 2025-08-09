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
  autoClose?: boolean; // Auto-close after successful submission
}

export default function CategoryFormDialog(props: CategoryFormDialogProps) {
  return (
    <Dialog open={props.open} onOpenChange={props.onClose}>
      <DialogContent className="bg-white border-purple-200 text-gray-800 sm:max-w-[425px] mx-4 sm:mx-auto max-w-[calc(100vw-2rem)] shadow-xl">
        <DialogHeader>
          <DialogTitle className="text-sm sm:text-base text-gray-800">
            {props.isEdit ? "Edit" : "Tambah"} Kategori{" "}
            {props.type === "income" ? "Pemasukan" : "Pengeluaran"}
          </DialogTitle>
          <DialogDescription className="text-gray-600 text-xs sm:text-sm">
            {props.isEdit
              ? "Perbarui informasi kategori"
              : "Buat kategori baru"}
          </DialogDescription>
        </DialogHeader>
        <CategoryForm
          name={props.name}
          setName={props.setName}
          onSubmit={async (e) => {
            await props.onSubmit(e);
            // Auto close after successful submission
            if (props.autoClose) {
              setTimeout(() => {
                props.onClose();
              }, 300);
            }
          }}
          loading={props.loading}
          isEdit={props.isEdit}
        />
      </DialogContent>
    </Dialog>
  );
}
