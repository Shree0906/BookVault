import { Request, Response, NextFunction } from "express";

import {
  getCatalogBooks,
  searchCatalogBooks,
} from "../../services/catalog/catalog.service";

export const getCatalogController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const page =
      Number(req.query.page) || 1;

    const limit =
      Number(req.query.limit) || 10;

    const result =
      await getCatalogBooks(page, limit);

    return res.status(200).json({
      success: true,
      data: result.books,
      page,
      totalBooks: result.totalBooks,
      totalPages: result.totalPages,
    });
  } catch (error) {
    next(error);
  }
};

export const searchCatalogController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const books = await searchCatalogBooks(
      (req.query.q as string) || ""
    );

    return res.status(200).json({
      success: true,
      data: books,
    });
  } catch (error) {
    next(error);
  }
};