import express from "express";
import {authCheck, signup, login, logout } from './auth.controller.js'; // Correctly import the controller functions
import {protectRoute} from './protectRoute.js';

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

router.get("/authCheck", protectRoute,  authCheck);

export default router; // Export the router
