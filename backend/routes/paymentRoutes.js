const { createOrder } = require("../controller/orderController");
const express = require("express");

const verifyPayment = (req, res) => {
  res.status(501).json({ message: "Payment verification is not implemented yet" });
};

const router = express.Router();

router.post("/order", createOrder);
router.post("/verify", verifyPayment);

module.exports = router;
