import { Button } from "@/components/ui/button";

interface Props {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const DataPagination = ({ page, totalPages, onPageChange }: Props) => {
  return (
    <div className="flex items-center justify-between p-3">
      <div className="flex-1 text-sm text-muted-foreground">
        PAGE {page} OF {totalPages || 1}
      </div>
      <div className="flex items-center justify-end space-x-2">
        <Button
          disabled={page === 1}
          variant={"outline"}
          size={"sm"}
          onClick={() => onPageChange(Math.max(1, page - 1))}
        >
          PREVIOUS
        </Button>
        <Button
          disabled={page === totalPages || totalPages === 0}
          variant={"outline"}
          size={"sm"}
          onClick={() => onPageChange(Math.max(totalPages, page + 1))}
        >
          NEXT
        </Button>
      </div>
    </div>
  );
};
