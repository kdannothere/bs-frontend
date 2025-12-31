import * as apiClient from "../../../core/api-client";
import { ApiError } from "../../../core/ApiError";
import type { Book } from "../types/book.types";

export async function getBooks(): Promise<Book[]> {
  try {
    console.log("before fetch response");
    const signal = AbortSignal.timeout(apiClient.timeoutMs);
    const response = await fetch(apiClient.baseUrl + "/books", {
      method: "GET",
      signal,
      headers: {
        "Content-Type": "application/json",
      },
    });
    console.log("after fetch response");

    if (!response.ok) {
      const errorData: Record<string, unknown> = await ApiError.buildErrorData(response);
      console.log("not ok");
      throw new ApiError("Failed to fetch books", response.status, errorData);
    }

    const books: Book[] = await response.json();
    return books;
  } catch (error: unknown) {
    if (error instanceof Error) {
      if (error?.name === "TimeoutError") {
        throw new ApiError("The server took too long to respond. Please try again later.");
      }
      if (error.name === "AbortError") {
        throw new ApiError("Request was cancelled.");
      }
      if (error.name === "ApiError") {
        throw error as ApiError;
      }
      throw new ApiError("Error loading books.");
    }
    throw new ApiError("An unexpected error occurred while loading books.");
  }
}

export async function addBook(book: Omit<Book, "id">): Promise<Book> {
  try {
    const signal = AbortSignal.timeout(apiClient.timeoutMs);
    const response = await fetch(apiClient.baseUrl + "/books", {
      method: "POST",
      signal,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(book),
    });

    if (!response.ok) {
      const errorData: Record<string, unknown> = await ApiError.buildErrorData(response);
      throw new ApiError("Failed to add a book", response.status, errorData);
    }

    const addedBook: Book = await response.json();
    return addedBook;
  } catch (error: unknown) {
    if (error instanceof Error) {
      if (error?.name === "TimeoutError") {
        throw new ApiError("The server took too long to respond. Please try again later.");
      }
      if (error.name === "AbortError") {
        throw new ApiError("Request was cancelled.");
      }
      throw new ApiError("Error adding a book.");
    }
    throw new ApiError("An unexpected error occurred while adding a book.");
  }
}
