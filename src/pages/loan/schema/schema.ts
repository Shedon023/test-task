import { z } from "zod";

export const personalInfoSchema = z.object({
  phone: z.string().min(1, "Телефон должен быть в формате 0XXX XXX XXX"),
  firstName: z.string().min(1, "Имя обязательно"),
  lastName: z.string().min(1, "Фамилия обязательна"),
  gender: z.literal(["male", "female"], { error: "Пол обязателен" }),
});

export const addressInfoSchema = z.object({
  workplace: z.string().min(1, "Место работы обязательно"),
  address: z.string().min(1, "Адрес обязателен"),
});

export const loanInfoSchema = z.object({
  loanAmount: z.int().positive().min(200).max(1000),
  loanTerm: z.int().positive().min(10).max(30),
});

export const loanSchema = z.object({
  ...personalInfoSchema.shape,
  ...addressInfoSchema.shape,
  ...loanInfoSchema.shape,
});

export type LoanFormData = z.infer<typeof loanSchema>;
