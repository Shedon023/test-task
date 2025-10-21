import { FormProvider, useForm } from "react-hook-form";
import { loanSchema, type LoanFormData } from "../schema/schema";
import { Outlet, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useStepGuard } from "../hooks/useStepGuard";

export const FormStepper = () => {
  const methods = useForm<LoanFormData>({
    defaultValues: {
      firstName: "",
      gender: undefined,
      lastName: "",
      phone: "",
      address: "",
      workplace: "",
      loanAmount: 200,
      loanTerm: 10,
    },
    resolver: zodResolver(loanSchema),
    mode: "all",
    shouldUnregister: false,
  });

  const {
    formState: { isDirty },
  } = methods;

  const navigate = useNavigate();

  useStepGuard({ isDirty, onTrigger: () => navigate("/", { replace: true }) });

  const onSubmit = (data: LoanFormData) => console.log(data);

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50 p-4'>
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className='w-full max-w-lg bg-white rounded-2xl shadow-md p-8 flex flex-col gap-6 min-h-[50vh] h-[100%]'>
          <Outlet />
        </form>
      </FormProvider>
    </div>
  );
};
