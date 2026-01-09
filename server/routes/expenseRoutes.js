const express = require("express");
const router = express.Router();
const { sendExpenseMail } = require("../controllers/expenseController");

router.post("/send", sendExpenseMail);

module.exports = router;
