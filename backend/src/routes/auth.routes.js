const express = require("express");
const asyncHandler = require("../utils/async-handler");
const autenticar = require("../middlewares/auth.middleware");
const controller = require("../controllers/auth.controller");

const router = express.Router();

router.post("/login", asyncHandler(controller.login));
router.post("/registro", asyncHandler(controller.registro));
router.get("/perfil", autenticar, asyncHandler(controller.perfil));

module.exports = router;
