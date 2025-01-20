import express from "express";
import {
	getSearchHistory,
	removeItemFromSearchHistory,
	searchMovie,
	searchPerson,
	searchTv,
} from "./search.controller.js";

import { authenticateJWT } from "./authenticateJWT.js";


const router = express.Router();


router.get("/person/:query", searchPerson);
router.get("/movie/:query", searchMovie);
router.get("/tv/:query", searchTv);

router.get("/history", authenticateJWT, getSearchHistory);

router.delete("/history/:id", removeItemFromSearchHistory);

export default router;
