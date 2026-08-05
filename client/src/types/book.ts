export enum BookStatus {
  WANT_TO_READ = "Want to Read",
  READING = "Reading",
  COMPLETED = "Completed",
}

export interface Book {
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

  status: BookStatus;

  userId: string;

  createdAt: string;
  updatedAt: string;
}

export interface BooksResponse {
  success: boolean;
  data: Book[];
}