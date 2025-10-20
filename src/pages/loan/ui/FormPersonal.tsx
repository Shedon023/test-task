import { useFormContext } from "react-hook-form";

import { useNavigate } from "react-router-dom";

import { Button } from "@/shared/ui/button";
import { SelectField, type SelectOption } from "./SelectField";
import type { LoanFormData } from "../schema/schema";
import TextFieldWithMask from "./TextFieldWithMask";
import { TextField } from "./TextField";

const GENDER_SELECT_OPTION: SelectOption[] = [
  { label: "Мужской", value: "male" },
  { label: "Женский", value: "female" },
];

export const FormPersonal = () => {
  const { trigger } = useFormContext<LoanFormData>();

  const navigate = useNavigate();

  const handleNavigate = async () => {
    const ok = await trigger(["firstName", "gender", "lastName", "phone"]);
    if (!ok) return;
    console.log(ok);
    navigate("/step2");
  };
  return (
    <div className='flex flex-col gap-6'>
      <h2 className='text-2xl font-semibold text-gray-800 mb-4 text-center'>Личные данные</h2>
      <TextFieldWithMask name='phone' />
      <TextField name='firstName' label='Имя' placeholder='Введите имя' />
      <TextField name='lastName' label='Фамилия' placeholder='Введите фамилию' />
      <SelectField name='gender' label='Пол' options={GENDER_SELECT_OPTION} />
      <Button variant='default' size='lg' type='button' onClick={handleNavigate}>
        Далее
      </Button>
    </div>
  );
};
