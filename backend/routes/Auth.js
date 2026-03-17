const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const {
  registerUser,
  loginUser,
  getUser,
  updateProfile
} = require("../controllers/authController");

// REGISTER
router.post("/register", registerUser);

// LOGIN
router.post("/login", loginUser);

// GET USER
router.get("/user/:username", getUser);

// UPDATE PROFILE IMAGE
router.put(
  "/update-profile",
  upload.single("profileImage"),
  updateProfile
);

module.exports = router;