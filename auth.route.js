import express from "express";
import { signup, login, logout } from './auth.controller.js'; // Correctly import the controller functions

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

export default router; // Export the router
