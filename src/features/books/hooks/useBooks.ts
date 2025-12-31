import { useState, useEffect, useCallback } from "react";
import type { Book } from "../types/book.types";
import * as bookRepository from "../api/book.repository";

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBooks = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await bookRepository.getBooks();
      setBooks(data);
    } catch (err) {
      setError("Failed to fetch books. Please try again later.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addBook = async (newBook: Omit<Book, "id">): Promise<Book | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const addedBook: Book = await bookRepository.addBook(newBook);
      setBooks((prevBooks) => [...prevBooks, addedBook]);
      return addedBook;
    } catch (err) {
      setError("Could not add the book.");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  return {
    books,
    isLoading,
    error,
    addBook,
    refresh: fetchBooks,
  };
}
