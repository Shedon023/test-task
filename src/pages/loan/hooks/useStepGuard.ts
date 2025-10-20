import { useEffect } from "react";
import type { FieldValues, UseFormGetValues } from "react-hook-form";

type useStepGuardConfig<T extends FieldValues> = {
  onTrigger: () => void;
  getValues: UseFormGetValues<T>;
};

export const useStepGuard = <T extends Record<string, unknown>>({
  onTrigger,

  getValues,
}: useStepGuardConfig<T>) => {
  useEffect(() => {
    const checkPrevStepCompletion = async () => {
      const touchedFields = getValues(undefined, { touchedFields: true });
      if (Object.keys(touchedFields).length === 0) {
        onTrigger();
      }
    };
    checkPrevStepCompletion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};
