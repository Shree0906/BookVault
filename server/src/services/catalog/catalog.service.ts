import CatalogBook from "../../models/CatalogBook.model";

export const getCatalogBooks = async (
  page: number,
  limit: number
) => {
  const skip = (page - 1) * limit;

  const [books, totalBooks] = await Promise.all([
    CatalogBook.find()
      .sort({ title: 1 })
      .skip(skip)
      .limit(limit),

    CatalogBook.countDocuments(),
  ]);

  return {
    books,
    totalBooks,
    totalPages: Math.ceil(totalBooks / limit),
  };
};

export const searchCatalogBooks = async (
  query: string
) => {
  return await CatalogBook.find({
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
      {
        tags: {
          $regex: query,
          $options: "i",
        },
      },
    ],
  }).limit(30);
};

