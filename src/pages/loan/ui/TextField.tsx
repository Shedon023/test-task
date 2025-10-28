import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { useController } from "react-hook-form";

type TextFieldProps = {
  name: string;
  label: string;
  placeholder: string;
  className?: string;
};

export const TextField = ({ name, label, placeholder }: TextFieldProps) => {
  const {
    field,
    fieldState: { error },
  } = useController({ name, defaultValue: "" });

  return (
    <div className='flex flex-col gap-1 w-full'>
      {label && <Label htmlFor={name}>{label}</Label>}
      <Input type='text' {...field} placeholder={placeholder} />
      {error && <span className={`${error?.message ? "text-red-500 text-sm mt-1" : ""}`}>{error.message}</span>}
    </div>
  );
};
