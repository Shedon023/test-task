import { useEffect } from "react";

type useStepGuardConfig = {
  onTrigger: () => void;
  isDirty: boolean;
};

export const useStepGuard = ({ onTrigger, isDirty }: useStepGuardConfig) => {
  useEffect(() => {
    if (!isDirty) {
      onTrigger();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};
