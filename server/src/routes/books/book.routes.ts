import { Router } from "express";

import authenticateUser from "../../middleware/auth.middleware";

import {
  createBookController,
  deleteBookController,
  getBooksController,
  getDashboardController,
  updateBookController,
  searchBooksController,
} from "../../controllers/books/book.controller";

const router = Router();

router.use(authenticateUser);

router.get("/search", authenticateUser, searchBooksController);

router.get("/", getBooksController);

router.post("/", createBookController);

router.put("/:id", updateBookController);

router.delete("/:id", deleteBookController);

router.get("/dashboard", getDashboardController);

export default router;