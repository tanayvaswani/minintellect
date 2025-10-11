import { z } from "zod";

export const registryInsertSchema = z.object({
  name: z.string().min(3, { message: "Name should be atleast 3 characters" }),
  description: z.string(),
});

export const registryUpdateSchema = registryInsertSchema.extend({
  id: z.string(),
});
