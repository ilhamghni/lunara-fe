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
      <DialogContent className="bg-gray-900 border-white/20 text-white sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {props.isEdit ? "Edit" : "Add"}{" "}
            {props.type === "income" ? "Income" : "Expense"} Category
          </DialogTitle>
          <DialogDescription className="text-white/60">
            {props.isEdit
              ? "Update category information"
              : "Create a new category"}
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