import express from "express";
import {authCheck, signup, login, logout } from './auth.controller.js'; // Correctly import the controller functions

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

router.get("/authCheck",  authCheck);

export default router; // Export the router
