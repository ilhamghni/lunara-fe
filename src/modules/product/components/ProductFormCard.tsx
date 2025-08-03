import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ProductForm from "./ProductForm";
import { ProductCreateInput, Type, SubType } from "../types";

interface ProductFormCardProps {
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
  onClose: () => void;
}

export default function ProductFormCard(props: ProductFormCardProps) {
  return (
    <Card className="w-full max-w-lg bg-gray-900 border-gray-700">
      <CardHeader>
        <CardTitle className="text-white">
          {props.isEdit ? "Edit Product" : "Add Product"}
        </CardTitle>
        <CardDescription className="text-gray-400">
          {props.isEdit ? "Update product information" : "Create a new product"}
        </CardDescription>
        <Button
          variant="ghost"
          size="sm"
          className="absolute top-4 right-4 text-gray-400 hover:text-red-500"
          onClick={props.onClose}
        >
          ×
        </Button>
      </CardHeader>
      <CardContent>
        <ProductForm
          form={props.form}
          setForm={props.setForm}
          types={props.types}
          subTypes={props.subTypes}
          onSubmit={props.onSubmit}
          loading={props.loading}
          error={props.error}
          onShowTypeModal={props.onShowTypeModal}
          onShowSubTypeModal={props.onShowSubTypeModal}
          isEdit={props.isEdit}
        />
      </CardContent>
      {props.error && (
        <CardFooter>
          <div className="text-red-500 text-sm">{props.error}</div>
        </CardFooter>
      )}
    </Card>
  );
}