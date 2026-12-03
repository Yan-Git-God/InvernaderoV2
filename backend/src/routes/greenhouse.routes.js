const express = require("express");
const asyncHandler = require("../utils/async-handler");
const controller = require("../controllers/greenhouse.controller");

const router = express.Router();

router.get("/", asyncHandler(controller.listar));

module.exports = router;
