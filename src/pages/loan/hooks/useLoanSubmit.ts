import { useMutation } from "@tanstack/react-query";
import { API } from "../../../shared/api/api";

export const useLoanSumbit = () => {
  return useMutation({
    mutationFn: async ({ firstName, lastName }: { firstName: string; lastName: string }) => {
      const body = { title: firstName + " " + lastName };

      const res = await API.post("products/add", body);

      return res.data;
    },
  });
};
