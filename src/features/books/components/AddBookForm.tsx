import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod"; // Important
import { useBooks } from "../hooks/useBooks";
import type { Book } from "../types/book.types";
import { BookSchema, type BookSchemaFormValues } from "../utils/book.validator";

export default function AddBookForm() {
  const state = useBooks();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<BookSchemaFormValues>({
    resolver: zodResolver(BookSchema), // Connects Zod to RHF
    defaultValues: {
      title: "",
      author: "",
      description: "",
    },
  });

  // 'data' is automatically typed and validated here
  const onSubmit = async (data: BookSchemaFormValues) => {
    try {
      const book: Omit<Book, "id"> = data;
      const addedBook = await state.addBook(book);
      if (addedBook) {
        console.log("Book added:", addedBook);
        reset(); // Clear form after success
      }
    } catch (error) {
      console.error("Submission failed", error);
    }
  };

  return (
    <div>
      <h1 className='text-3xl font-bold mt-4 mb-12'>New book</h1>
      <form className='flex flex-col gap-4' onSubmit={handleSubmit(onSubmit)}>
        {/* Title Field */}
        <div>
          <p className='font-bold'>Title</p>
          <input
            className={`border-2 rounded p-2 ${
              errors.title ? "border-red-500" : "border-yellow-700"
            }`}
            type='text'
            {...register("title")}
          />
          {errors.title && <span className='text-red-500 text-sm'>{errors.title.message}</span>}
        </div>

        {/* Author Field */}
        <div>
          <p className='font-bold'>Author</p>
          <input
            className={`border-2 rounded p-2 ${
              errors.author ? "border-red-500" : "border-yellow-700"
            }`}
            type='text'
            {...register("author")}
          />
          {errors.author && <span className='text-red-500 text-sm'>{errors.author.message}</span>}
        </div>

        {/* Description Field */}
        <div>
          <p className='font-bold'>Description</p>
          <textarea
            className={`min-w-64 h-fit border-2 rounded p-2 resize-none ${
              errors.description ? "border-red-500" : "border-yellow-700"
            }`}
            {...register("description")}
          />
          {errors.description && (
            <span className='text-red-500 text-sm'>{errors.description.message}</span>
          )}
        </div>

        <button
          className='bg-yellow-700 text-white p-2 rounded disabled:bg-gray-400'
          type='submit'
          disabled={isSubmitting}
        >
          {isSubmitting ? "Adding..." : "Add"}
        </button>
      </form>
    </div>
  );
}
