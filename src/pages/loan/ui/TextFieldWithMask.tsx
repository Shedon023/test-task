import { Label } from "@/shared/ui/label";
import { useController } from "react-hook-form";
import { IMaskInput } from "react-imask";

type TextFieldWithMaskProps = {
  name: string;
};

const TextFieldWithMask = ({ name }: TextFieldWithMaskProps) => {
  const {
    field,
    fieldState: { error },
  } = useController({ name });

  return (
    <div className='flex flex-col gap-2'>
      <Label className='font-medium text-gray-700'>Телефон</Label>
      <IMaskInput
        value={field.value}
        inputRef={field.ref}
        onAccept={(value) => field.onChange(value)}
        onBlur={field.onBlur}
        mask='0 000 000 000'
        placeholder='0XXX XXX XXX'
        unmask={false}
        className={`flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
      {error && <span className='text-red-500 text-sm'>{error.message}</span>}
    </div>
  );
};

export default TextFieldWithMask;
