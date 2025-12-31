import z from "zod";

export const BookSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title must be less than 255 characters"),
  author: z.string().min(1, "Author is required").max(255, "Author must be less than 255 characters"),
  description: z.string().min(1, "Description is required").max(255, "Description must be less than 255 characters"),
});

export type BookSchemaFormValues = z.infer<typeof BookSchema>;
