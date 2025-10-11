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
      <div className="py-4 px-3 md:px-8 flex flex-col gap-y-4">
        <div className="flex items-center justify-between">
          <h5 className="font-medium text-xl">My Registries</h5>
          <Button onClick={() => setIsDialogOpen(true)}>New Registry</Button>
        </div>
        <div className="flex items-center gap-x-2 p-1">
          <RegistrySearchFilters />
          {isAnyFilterModified && (
            <Button variant={"outline"} size={"sm"} onClick={onClearFilters}>
              <XCircleIcon />
              Clear
            </Button>
          )}
        </div>
      </div>
    </>
  );
};
