import { Label } from "@/shared/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { useController } from "react-hook-form";

export type SelectOption = {
  label: string;
  value: string;
};

export type SelectProps = {
  name: string;
  className?: string;
  label: string;
  options: SelectOption[];
  placeholder?: string;
};

export const SelectField = ({ name, label, options, placeholder = "Выберите значение" }: SelectProps) => {
  const {
    field,
    fieldState: { error },
  } = useController({
    name,
    defaultValue: "",
  });

  return (
    <div className='flex flex-col gap-[8px] w-full'>
      {label && <Label htmlFor={name}>{label}</Label>}
      <Select required value={field.value} onValueChange={field.onChange}>
        <SelectTrigger id={name}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((el) => (
            <SelectItem key={el.value} value={el.value}>
              {el.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && <span className={`${error?.message ? "text-red-500 text-sm mt-1" : ""}`}>{error.message}</span>}
    </div>
  );
};
