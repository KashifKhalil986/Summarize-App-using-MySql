const express = require("express");
const summarizeText = require("../controllers/generateSummaryController");

const router = express.Router();

router.post("/summarize", summarizeText);

module.exports = router;  
