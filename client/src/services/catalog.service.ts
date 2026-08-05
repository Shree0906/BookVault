import apiClient from "@/lib/axios";

export interface CatalogBook {
  _id: string;
  title: string;
  author: string;
  publisher: string;
  publishedYear: number;
  pages: number;
  description: string;
  coverImageUrl: string;
  rating: number | null;
  tags: string[];
}

export interface CatalogResponse {
  success: boolean;
  data: CatalogBook[];
  page: number;
  totalBooks: number;
  totalPages: number;
}

export async function getCatalogBooks(
  page = 1,
  limit = 9
) {
  const { data } =
    await apiClient.get<CatalogResponse>(
      "/catalog",
      {
        params: {
          page,
          limit,
        },
      }
    );

  return data;
}

export async function searchCatalogBooks(
  query: string
) {
  const { data } =
    await apiClient.get<CatalogResponse>(
      "/catalog/search",
      {
        params: {
          q: query,
        },
      }
    );

  return data;
}