import { NextFunction, Request, Response } from "express";

import {
  createBook,
  deleteBook,
  getBooks,
  getDashboardStatistics,
  updateBook,
  searchBooks,
} from "../../services/books/book.service";

import { bookSchema } from "../../validators/books/book.validator";

export const createBookController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    bookSchema.parse(req.body);

    const book = await createBook({
      ...req.body,
      userId: req.user!.id as string,
    });

    return res.status(201).json({
      success: true,
      message: "Book created successfully.",
      data: book,
    });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message ===
        "Book already exists in your library."
    ) {
      return res.status(409).json({
        success: false,
        message: error.message,
      });
    }

    next(error);
  }
};
export const getBooksController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const books = await getBooks(
  req.user!.id as string,
  req.query.status as string,
  req.query.tag as string,
  req.query.q as string
);

    return res.status(200).json({
      success: true,
      data: books,
    });
  } catch (error) {
    next(error);
  }
};

export const updateBookController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    bookSchema.partial().parse(req.body);

    const book = await updateBook(
      req.params.id as string,
      req.user!.id as string,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Book updated successfully.",
      data: book,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteBookController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    await deleteBook(
      req.params.id as string,
      req.user!.id as string
    );

    return res.status(200).json({
      success: true,
      message: "Book deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};

export const getDashboardController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const statistics = await getDashboardStatistics(
      req.user!.id as string
    );

    return res.status(200).json({
      success: true,
      data: statistics,
    });
  } catch (error) {
    next(error);
  }
};

export const searchBooksController = async (
  req: Request,
  res: Response
) => {
  try {
    const query = req.query.q as string;

    const books = await searchBooks(
      req.user!.id as string,
      query
    );

    return res.status(200).json({
      success: true,
      data: books,
    });

  } catch {
    return res.status(500).json({
      success: false,
      message: "Failed to search books.",
    });
  }
};