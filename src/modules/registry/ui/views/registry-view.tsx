"use client";

import { useRouter } from "next/navigation";
import { useSuspenseQuery } from "@tanstack/react-query";

import { useTRPC } from "@/trpc/client";

import { columns } from "../components/columns";
import { useRegistryFilters } from "../../hooks/use-registry-filters";
import { DataPagination } from "../components/data-pagination";
import { DataTable } from "../components/data-table";
import { ErrorState } from "@/components/error-state";
import { EmptyState } from "@/components/empty-state";
import { LoadingState } from "@/components/loading-state";

export const RegistryView = () => {
  const [filters, setFilters] = useRegistryFilters();

  const router = useRouter();
  const trpc = useTRPC();

  const { data } = useSuspenseQuery(
    trpc.registry.getMany.queryOptions({
      ...filters,
    })
  );

  return (
    <div className="flex-1 pb-4 px-4 md:px-8 flex flex-col gap-y-4">
      <DataTable
        data={data.items}
        columns={columns}
        onRowClick={(row) => router.push(`/registry/${row.id}`)}
      />
      <DataPagination
        page={filters.page}
        totalPages={data.totalPages}
        onPageChange={(page) => setFilters({ page: page })}
      />
      {data.items.length === 0 && (
        <EmptyState
          title={"Create your first registry"}
          description={
            "Create your first registry to start saving prompts in it"
          }
        />
      )}
    </div>
  );
};

export const RegistryViewLoading = () => {
  return (
    <LoadingState
      title={"Loading registries"}
      description={"This may take a few seconds..."}
    />
  );
};

export const RegistryViewError = () => {
  return (
    <ErrorState
      title={"Something went wrong while loading registries"}
      description={"Please try again."}
    />
  );
};
