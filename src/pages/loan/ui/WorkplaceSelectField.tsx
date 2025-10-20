import { useQuery } from "@tanstack/react-query";
import { SelectField } from "./SelectField";
import { API } from "@/shared/api/api";

export const WorkplaceSelectField = ({ name }: { name: string }) => {
  const query = useQuery({
    queryKey: ["workplaces"],
    queryFn: async () => {
      const res = await API.get<string[]>("products/category-list");
      return res.data.map((el) => ({ label: el, value: el }));
    },
  });

  return <SelectField label='Место работы' name={name} options={query.data ?? []} />;
};
