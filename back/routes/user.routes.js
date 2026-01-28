const express = require("express");
const auth = require("../middlewares/auth");
const role = require("../middlewares/role");

const router = express.Router();

router.get("/admin", auth, role("ADMIN"), (req, res) => {
  res.json({ message: "Admin dashboard data" });
});

router.get("/user", auth, role("ADMIN", "USER"), (req, res) => {
  res.json({ message: "User dashboard data" });
});

module.exports = router;
