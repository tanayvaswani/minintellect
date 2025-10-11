import { GiEmptyHourglass } from "react-icons/gi";

interface Props {
  title: string;
  description: string;
}

export const EmptyState = ({ title, description }: Props) => {
  return (
    <div className="flex flex-col items-center justify-center gap-y-3 uppercase">
      <div className="flex flex-col items-center justify-center gap-y-3 p-10">
        <GiEmptyHourglass className="size-12" />

        <div className="flex flex-col gap-y-3 max-w-md mx-auto text-center">
          <h6 className="text-lg font-medium">{title}</h6>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </div>
  );
};
