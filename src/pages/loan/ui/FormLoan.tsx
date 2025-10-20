import { Button } from "@/shared/ui/button";
import { useFormContext } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { type LoanFormData } from "../schema/schema";
import { SliderField } from "./SliderField";
import { useLoanSumbit } from "../hooks/useLoanSubmit";
import { useState } from "react";

import { FinalModal } from "./FinalModal";
import { ArrowLeft } from "lucide-react";

export const FormLoan = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittedData, setSubmittedData] = useState<LoanFormData | null>(null);

  const navigate = useNavigate();

  const { handleSubmit } = useFormContext<LoanFormData>();

  const { mutateAsync } = useLoanSumbit();

  const sendLoanRequest = handleSubmit(async (data) => {
    try {
      await mutateAsync(data);
      setSubmittedData(data);
      setIsModalOpen(true);
    } catch (e) {
      console.error(e);
    }
  });

  const handleStepBack = async () => {
    navigate("/step2");
  };

  return (
    <div className='flex flex-col gap-6 relative flex-1 justify-between'>
      <h2 className='text-2xl font-semibold text-gray-800 mb-4 text-center'>Параметры займа</h2>

      <div className='flex flex-col gap-4'>
        <SliderField label='Сумма займа' name='loanAmount' min={200} max={1000} step={100} />
        <SliderField label='Срок займа' name='loanTerm' min={10} max={30} step={1} />
      </div>
      <Button
        size='icon'
        variant='ghost'
        type='button'
        onClick={handleStepBack}
        className='absolute top-0 left-0  hover:bg-transparent group cursor-pointer w-[40px] h-[40px] p-0 '>
        <ArrowLeft className='stroke-black/50 group-hover:stroke-black transition-colors min-w-[24px] min-h-[24px] ' />
      </Button>
      <Button size='lg' variant='default' type='submit' onClick={sendLoanRequest}>
        Подать заявку
      </Button>

      <FinalModal
        firstName={submittedData?.firstName}
        lastName={submittedData?.lastName}
        loanAmount={submittedData?.loanAmount}
        loanTerm={submittedData?.loanTerm}
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </div>
  );
};
