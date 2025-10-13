"use client";

import { ColumnDef } from "@tanstack/react-table";
import { HiDocument } from "react-icons/hi2";

import { Badge } from "@/components/ui/badge";

import { RegistryGetOne } from "../../types";
import { cn } from "@/lib/utils";

export const columns: ColumnDef<RegistryGetOne>[] = [
  {
    accessorKey: "name",
    header: "Registry",
    cell: ({ row }) => (
      <div className="flex items-center gap-x-2">
        <span className="font-semibold capitalize">{row.original.name}</span>
      </div>
    ),
  },
  {
    accessorKey: "description",
    header: "Description",
    cell: ({ row }) => (
      <div className="flex items-center gap-x-2">
        <span className="font-light">{row.original.description ?? ""}</span>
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
            ? "bg-emerald-800 text-emerald-300"
            : "bg-zinc-800 text-zinc-300"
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
