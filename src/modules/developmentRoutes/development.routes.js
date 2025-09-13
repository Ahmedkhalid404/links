const developmentController = require('./development.controller');
const express = require("express");
const AuthValidation = require("../../middlewares/auth.middleware");

const router = express.Router();

router.all("/", developmentController.pong);
router.all("/auth", AuthValidation(["USER"]), developmentController.pong_auth)

module.exports = router;