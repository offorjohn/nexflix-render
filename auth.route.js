import express from "express";
import { signup, login, logout } from './auth.controller.js'; // Correctly import the controller functions

const router = express.Router();

router.get("/signup", signup);
router.get("/login", login);
router.get("/logout", logout);

export default router; // Export the router
