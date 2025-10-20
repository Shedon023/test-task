import { cn } from "@/shared/lib/utils";
import { Label } from "@/shared/ui/label";
import { Slider } from "@/shared/ui/slider";
import { useController } from "react-hook-form";

type SliderFieldType = {
  className?: string;
  name: string;
  label: string;
  max?: number;
  min?: number;
  step?: number;
};

export const SliderField = ({ className, name, label, max, min, step }: SliderFieldType) => {
  const { field } = useController({
    name,
    defaultValue: min,
  });

  return (
    <div className={cn("flex flex-col gap-[32px]", className)}>
      {label && <Label htmlFor={name}>{label}</Label>}
      <div className='flex flex-col w-full gap-[8px]'>
        <Slider
          value={[field.value]}
          onValueChange={(val) => {
            field.onChange(val[0]);
          }}
          max={max}
          min={min}
          step={step}
        />
        <div className='flex w-full justify-between '>
          <span>{min}</span>
          <span>{max}</span>
        </div>
      </div>
    </div>
  );
};
