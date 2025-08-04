import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import SubTypeForm from "./SubTypeForm";
import { Type } from "../types";

interface SubTypeFormCardProps {
  name: string;
  setName: (v: string) => void;
  typeId: number;
  setTypeId: (v: number) => void;
  types: Type[];
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
  isEdit?: boolean;
  onClose: () => void;
}

export default function SubTypeFormCard(props: SubTypeFormCardProps) {
  return (
    <Card className="w-full max-w-md bg-gray-900 border-gray-700">
      <CardHeader>
        <CardTitle className="text-white">
          {props.isEdit ? "Edit Sub Type" : "Add Sub Type"}
        </CardTitle>
        <CardDescription className="text-gray-400">
          {props.isEdit
            ? "Update sub type information"
            : "Create a new sub type"}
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
        <SubTypeForm
          name={props.name}
          setName={props.setName}
          typeId={props.typeId}
          setTypeId={props.setTypeId}
          types={props.types}
          onSubmit={props.onSubmit}
          loading={props.loading}
          isEdit={props.isEdit}
        />
      </CardContent>
    </Card>
  );
}
