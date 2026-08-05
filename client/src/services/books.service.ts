import apiClient from "@/lib/axios";
import { BooksResponse } from "@/types/book";
import { Book } from "@/types/book";


export async function getBooks(
  status?: string,
  tag?: string,
  q?: string
) {
  const { data } =
    await apiClient.get<BooksResponse>(
      "/books",
      {
        params: {
          status,
          tag,
          q,
        },
      }
    );

  return data;
}

export async function searchBooks(query: string) {
  const { data } = await apiClient.get("/books/search", {
    params: {
      q: query,
    },
  });

  return data;
}

export async function createBook(book: Omit<Book, "_id" | "userId" | "createdAt" | "updatedAt">) {
  const { data } = await apiClient.post("/books", book);
  return data;
}

export async function updateBook(id: string, book: Partial<Book>) {
  const { data } = await apiClient.put(`/books/${id}`, book);
  return data;
}

export async function deleteBook(id: string) {
  const { data } = await apiClient.delete(`/books/${id}`);
  return data;
}