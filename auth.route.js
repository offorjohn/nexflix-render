const express = require("express");

const router = express.Router();

const { login, logout, signup } = require('./auth.controller.js');  // Correctly import the controller functions

router.get("/signup",signup);

router.get("/login", login);

router.get("/logout",logout);

module.exports = router;
