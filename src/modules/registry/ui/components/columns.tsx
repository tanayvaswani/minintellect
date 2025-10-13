"use client";

import { ColumnDef } from "@tanstack/react-table";
import { HiDocument } from "react-icons/hi2";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";

import { RegistryGetOne } from "../../types";

export const columns: ColumnDef<RegistryGetOne>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        onClick={(event) => event.stopPropagation()}
        type={"button"}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        onClick={(event) => event.stopPropagation()}
        type={"button"}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "id",
    header: "ID",
    cell: ({ row }) => (
      <div className="flex items-center">
        <Badge
          variant={"secondary"}
          className="text-xs truncate bg-orange-900 text-orange-200"
        >
          {row.original.id}
        </Badge>
      </div>
    ),
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => (
      <div className="flex items-center">
        <span className="capitalize text-muted-foreground">
          {row.original.name}
        </span>
      </div>
    ),
  },
  {
    accessorKey: "description",
    header: "Description",
    cell: ({ row }) => (
      <div className="flex items-center gap-x-2">
        <span className="font-light text-muted-foreground truncate">
          {row.original.description ?? ""}
        </span>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge
        className={cn(
          "flex items-center gap-x-2",
          row.original.status == "active"
            ? "bg-emerald-800 text-emerald-200"
            : "bg-yellow-900 text-yellow-200"
        )}
      >
        <span className="font-light text-xs uppercase">
          {row.original.status ?? ""}
        </span>
      </Badge>
    ),
  },
  {
    accessorKey: "promptCount",
    header: "Prompts",
    cell: ({ row }) => (
      <Badge className="flex items-center gap-x-2" variant={"outline"}>
        <HiDocument className="size-4" />
        {/* {row.original.promptsCount === 1 ? "Prompt" : "Prompts"} */}1 Prompt
      </Badge>
    ),
  },
];
