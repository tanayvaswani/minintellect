import { SearchIcon } from "lucide-react";

import { Input } from "@/components/ui/input";

import { useRegistryFilters } from "../../hooks/use-registry-filters";

export const RegistrySearchFilters = () => {
  const [filters, setFilters] = useRegistryFilters();

  return (
    <div className="relative">
      <Input
        placeholder={"Filter by name"}
        className={"h-9 bg-muted-foreground w-[180px] md:w-[300px] pl-7"}
        value={filters.search}
        onChange={(event) => setFilters({ search: event.target.value })}
      />
      <SearchIcon className="size-4 absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
};
