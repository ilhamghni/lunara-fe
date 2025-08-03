import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import TypeForm from "./TypeForm";

interface TypeFormCardProps {
  name: string;
  setName: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
  isEdit?: boolean;
  onClose: () => void;
}

export default function TypeFormCard(props: TypeFormCardProps) {
  return (
    <Card className="w-full max-w-md bg-gray-900 border-gray-700">
      <CardHeader>
        <CardTitle className="text-white">
          {props.isEdit ? "Edit Type" : "Add Type"}
        </CardTitle>
        <CardDescription className="text-gray-400">
          {props.isEdit ? "Update type information" : "Create a new type"}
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
        <TypeForm
          name={props.name}
          setName={props.setName}
          onSubmit={props.onSubmit}
          loading={props.loading}
          isEdit={props.isEdit}
        />
      </CardContent>
    </Card>
  );
}