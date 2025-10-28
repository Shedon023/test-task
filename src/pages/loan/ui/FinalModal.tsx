import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/shared/ui/dialog";

type FinalModalProps = {
  firstName: string | undefined;
  lastName: string | undefined;
  loanAmount: number | undefined;
  loanTerm: number | undefined;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
};

export const FinalModal = ({ firstName, lastName, loanAmount, loanTerm, isOpen, onOpenChange }: FinalModalProps) => {
  return (
    <Dialog onOpenChange={onOpenChange} open={isOpen}>
      <DialogContent className='flex flex-col h-[300px]'>
        <DialogTitle className='break-words text-3xl text-center'>{`Поздравляем!`}</DialogTitle>
        <DialogDescription className='flex flex-col  flex-1 w-full text-md pt-[36px]'>
          <span className='text-center text-xl flex justify-center'>{`${lastName} ${firstName}, Вам одобрена сумма $${loanAmount} на срок ${loanTerm} дней.`}</span>
        </DialogDescription>
      </DialogContent>
    </Dialog>
  );
};
