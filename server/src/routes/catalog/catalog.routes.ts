import { Router } from "express";

import {
  getCatalogController,
  searchCatalogController,
} from "../../controllers/catalog/catalog.controller";

const router = Router();

router.get("/", getCatalogController);
router.get("/search", searchCatalogController);

export default router;