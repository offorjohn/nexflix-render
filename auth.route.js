const express = require("express");
import { signup} from './controllers/auth.controller.js' 

const router = express.Router();

router.get("/signup", signup);

router.get("/login");

router.get("/logout");

module.exports = router;
