import { LoaderIcon } from "lucide-react";

interface Props {
  title: string;
  description: string;
}

export const LoadingState = ({ title, description }: Props) => {
  return (
    <div className="py-4 px8 flex flex-1 items-center justify-center uppercase">
      <div className="flex flex-col items-center justify-center gap-y-3 p-10">
        <LoaderIcon className="size-6 animate-spin text-primary" />

        <div className="flex flex-col gap-y-3 text-center">
          <h6 className="text-lg font-medium">{title}</h6>
          <p className="text-sm">{description}</p>
        </div>
      </div>
    </div>
  );
};
