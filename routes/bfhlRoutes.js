const express = require("express");
const router = express.Router();

const controller = require("../controllers/bfhlController");

router.get("/", controller.healthCheck);
router.post("/", controller.handlePost);

module.exports = router;
