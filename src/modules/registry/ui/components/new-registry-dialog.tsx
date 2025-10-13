import { ResponsiveDialog } from "@/components/responsive-dialog";

import { RegistryForm } from "./registry-form";

interface NewRegistryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const NewRegistryDialog = ({
  open,
  onOpenChange,
}: NewRegistryDialogProps) => {
  return (
    <ResponsiveDialog
      title="New Registry"
      description="Create New Registry"
      open={open}
      onOpenChange={onOpenChange}
    >
      <RegistryForm
        onSuccess={() => onOpenChange(false)}
        onCancel={() => onOpenChange(false)}
      />
    </ResponsiveDialog>
  );
};
