const express = require("express");
const asyncHandler = require("../utils/async-handler");
const controller = require("../controllers/user.controller");

const router = express.Router();

router.get("/", asyncHandler(controller.listar));
router.post("/", asyncHandler(controller.crear));
router.delete("/:id", asyncHandler(controller.eliminar));

module.exports = router;
