const express = require("express");
const asyncHandler = require("../utils/async-handler");
const exigirRol = require("../middlewares/role.middleware");
const controller = require("../controllers/summary.controller");

const router = express.Router();

router.get("/", exigirRol("usuario"), asyncHandler(controller.usuario));
router.get("/admin", exigirRol("admin"), asyncHandler(controller.admin));

module.exports = router;
