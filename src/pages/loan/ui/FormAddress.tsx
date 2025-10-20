import { useFormContext } from "react-hook-form";
import { type LoanFormData } from "../schema/schema";
import { useNavigate } from "react-router-dom";
import { Button } from "@/shared/ui/button";
import { TextField } from "./TextField";
import { WorkplaceSelectField } from "./WorkplaceSelectField";
import { ArrowLeft } from "lucide-react";

export const FormAddress = () => {
  const { trigger } = useFormContext<LoanFormData>();

  const navigate = useNavigate();

  const handleStepForward = async () => {
    const ok = await trigger(["address", "workplace"]);
    if (!ok) return;
    console.log(ok);
    navigate("/step3");
  };

  const handleStepBack = async () => {
    navigate("/");
  };

  return (
    <div className='flex flex-col gap-6 relative flex-1 justify-between'>
      <h2 className='text-2xl font-semibold text-gray-800 mb-4 text-center '>Адрес</h2>

      <div className='flex flex-col gap-4'>
        <WorkplaceSelectField name='workplace' />
        <TextField name='address' label='Адрес проживания' placeholder='Введите адрес' />
      </div>

      <Button
        size='icon'
        variant='ghost'
        type='button'
        onClick={handleStepBack}
        className='absolute top-0 left-0  hover:bg-transparent group cursor-pointer w-[40px] h-[40px] p-0 '>
        <ArrowLeft className='stroke-black/50 group-hover:stroke-black transition-colors min-w-[24px] min-h-[24px] ' />
      </Button>
      <Button size='lg' variant='default' type='button' onClick={handleStepForward}>
        Далее
      </Button>
    </div>
  );
};
