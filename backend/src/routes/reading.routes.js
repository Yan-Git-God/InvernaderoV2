const express = require("express");
const asyncHandler = require("../utils/async-handler");
const controller = require("../controllers/reading.controller");

const router = express.Router();

router.get("/", asyncHandler(controller.listar));
router.post("/", asyncHandler(controller.crear));

module.exports = router;
