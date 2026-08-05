import Book, { BookStatus } from "../../models/Book.model";

interface CreateBookPayload {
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
}

interface UpdateBookPayload
  extends Partial<Omit<CreateBookPayload, "userId">> {}

export const createBook = async (
  payload: CreateBookPayload
) => {
  const existingBook = await Book.findOne({
    userId: payload.userId,
    title: payload.title,
    author: payload.author,
  });

  if (existingBook) {
    throw new Error(
      "Book already exists in your library."
    );
  }

  return await Book.create(payload);
};

export const getBooks = async (
  userId: string,
  status?: string,
  tag?: string,
  search?: string
) => {
  const query: Record<string, unknown> = {
    userId,
  };

  if (status) {
    query.status = status;
  }

  if (tag) {
    query.tags = tag;
  }

  if (search) {
    query.$or = [
      {
        title: {
          $regex: search,
          $options: "i",
        },
      },
      {
        author: {
          $regex: search,
          $options: "i",
        },
      },
    ];
  }

  return await Book.find(query).sort({
    createdAt: -1,
  });
};

export const updateBook = async (
  bookId: string,
  userId: string,
  payload: UpdateBookPayload
) => {
  const book = await Book.findOneAndUpdate(
    {
      _id: bookId,
      userId,
    },
    payload,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!book) {
    throw new Error("Book not found.");
  }

  return book;
};

export const deleteBook = async (
  bookId: string,
  userId: string
) => {
  const book = await Book.findOneAndDelete({
    _id: bookId,
    userId,
  });

  if (!book) {
    throw new Error("Book not found.");
  }
};

export const getDashboardStatistics = async (
  userId: string
) => {
  const [
    totalBooks,
    completedBooks,
    readingBooks,
    wantToReadBooks,
  ] = await Promise.all([
    Book.countDocuments({ userId }),

    Book.countDocuments({
      userId,
      status: BookStatus.COMPLETED,
    }),

    Book.countDocuments({
      userId,
      status: BookStatus.READING,
    }),

    Book.countDocuments({
      userId,
      status: BookStatus.WANT_TO_READ,
    }),
  ]);

  return {
    totalBooks,
    completedBooks,
    readingBooks,
    wantToReadBooks,
  };
};

export const searchBooks = async (
  userId: string,
  query: string
) => {
  return Book.find({
  userId,
  $or: [
    {
      title: {
        $regex: query,
        $options: "i",
      },
    },
    {
      author: {
        $regex: query,
        $options: "i",
      },
    },
  ],
});
};