"use client";

import { useState } from "react";
import { XCircleIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { NewRegistryDialog } from "@/modules/registry/ui/components/new-registry-dialog";
import { DEFAULT_PAGE } from "@/constants";

import { useRegistryFilters } from "../../hooks/use-registry-filters";
import { RegistrySearchFilters } from "./registry-search-filter";

export const RegistryListHeader = () => {
  const [filters, setFilters] = useRegistryFilters();
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);

  const isAnyFilterModified = !!filters.search;

  const onClearFilters = () => {
    setFilters({
      search: "",
      page: DEFAULT_PAGE,
    });
  };

  return (
    <>
      <NewRegistryDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
      <div className="flex items-center justify-between border-b p-3">
        <div className="flex items-center gap-x-2">
          <RegistrySearchFilters />
          {isAnyFilterModified && (
            <Button variant={"outline"} size={"sm"} onClick={onClearFilters}>
              <XCircleIcon />
              Clear
            </Button>
          )}
        </div>
        <div className="flex items-center justify-between">
          <Button onClick={() => setIsDialogOpen(true)}>New Registry</Button>
        </div>
      </div>
    </>
  );
};
