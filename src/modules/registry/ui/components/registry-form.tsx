"use client";

import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader } from "lucide-react";

import { useTRPC } from "@/trpc/client";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { registryInsertSchema } from "../../schema";
import { RegistryGetOne } from "../../types";

interface RegistryFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
  initialValues?: RegistryGetOne;
}

export const RegistryForm = ({
  onSuccess,
  onCancel,
  initialValues,
}: RegistryFormProps) => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const trpc = useTRPC();

  const createRegistry = useMutation(
    trpc.registry.create.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries(
          trpc.registry.getMany.queryOptions({})
        );

        onSuccess?.();
      },
      onError: (error) => {
        toast.error(error.message);
      },
    })
  );

  const updateRegistry = useMutation(
    trpc.registry.update.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries(
          trpc.registry.getMany.queryOptions({})
        );

        if (initialValues?.id) {
          await queryClient.invalidateQueries(
            trpc.registry.getOne.queryOptions({ id: initialValues.id })
          );
        }

        onSuccess?.();
      },
      onError: (error) => {
        toast.error(error.message);
      },
    })
  );

  const form = useForm<z.infer<typeof registryInsertSchema>>({
    resolver: zodResolver(registryInsertSchema),
    defaultValues: {
      name: initialValues?.name ?? "",
      description: initialValues?.description ?? "",
    },
  });

  const isEdit = !!initialValues?.id;
  const isPending = createRegistry?.isPending || updateRegistry?.isPending;

  const onSubmit = (values: z.infer<typeof registryInsertSchema>) => {
    if (isEdit) {
      updateRegistry.mutate({ ...values, id: initialValues.id });
    } else {
      createRegistry.mutate(values);
    }
  };

  return (
    <Form {...form}>
      <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          name="name"
          control={form.control}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder={""} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          name="description"
          control={form.control}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder={"Write a description for your registry..."}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-between gap-2 max-w-full">
          {onCancel && (
            <Button
              variant={"outline"}
              type={"button"}
              disabled={isPending}
              onClick={() => onCancel()}
              className="w-1/2"
            >
              Cancel
            </Button>
          )}
          <Button
            variant={"default"}
            type={"submit"}
            disabled={isPending}
            className="w-1/2"
          >
            {isPending ? (
              <Loader className="size-4 animate-spin" />
            ) : isEdit ? (
              "Update"
            ) : (
              "Create"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
};
