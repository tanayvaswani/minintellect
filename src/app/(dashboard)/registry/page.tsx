import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ErrorBoundary } from "react-error-boundary";
import { Suspense } from "react";

import { auth } from "@/lib/auth";
import { getQueryClient, trpc } from "@/trpc/server";

import { RegistryListHeader } from "@/modules/registry/ui/components/registry-header";
import {
  RegistryView,
  RegistryViewError,
  RegistryViewLoading,
} from "@/modules/registry/ui/views/registry-view";

const Page = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    redirect("/sign-in");
  }

  const queryClient = getQueryClient();
  void queryClient.prefetchQuery(trpc.registry.getMany.queryFilter({}));

  return (
    <>
      <RegistryListHeader />
      <HydrationBoundary state={dehydrate(queryClient)}>
        <Suspense fallback={<RegistryViewLoading />}>
          <ErrorBoundary fallback={<RegistryViewError />}>
            <RegistryView />
          </ErrorBoundary>
        </Suspense>
      </HydrationBoundary>
    </>
  );
};

export default Page;
