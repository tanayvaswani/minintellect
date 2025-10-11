"use client";

import { ColumnDef } from "@tanstack/react-table";
import { CornerDownRight, VideoIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";

import GeneratedAvatar from "@/components/generated-avatar";

import { RegistryGetOne } from "../../types";

export const columns: ColumnDef<RegistryGetOne>[] = [
  {
    accessorKey: "name",
    header: "Registry",
    cell: ({ row }) => (
      <div className="flex flex-col gap-y-1">
        <div className="flex items-center gap-x-2">
          <GeneratedAvatar
            variant={"botttsNeutral"}
            seed={row.original.name}
            className="size-6"
          />
          <span className="font-semibold capitalize">{row.original.name}</span>
        </div>

        <div className="flex items-center gap-x-1.5">
          <CornerDownRight className="size-3 text-muted-foreground" />
          <span className="text-sm text-muted-foreground capitalize max-w-[200px] truncate">
            {row.original?.description ?? ""}
          </span>
        </div>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge
        className="flex items-center gap-x-2 [&>svg]:size-2"
        variant={"outline"}
      >
        <VideoIcon className="text-blue-700" />
        {row.original}{" "}
        {row.original === 1 ? "meeting" : "meetings"}
      </Badge>
    ),
  },
];
