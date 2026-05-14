const express = require("express");
const router = express.Router();
const multer = require("multer");
const {
  uploadPost,
  getFeed,
  getUserPosts,
  likePost,
  addComment,
  searchUsers,
} = require("../Controllers/postController");
const { protect } = require("../Controllers/authMiddleware");

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post("/", protect, upload.single("image"), uploadPost);
router.get("/feed", protect, getFeed);
router.get("/search", protect, searchUsers);
router.get("/user/:username", protect, getUserPosts);
router.put("/:id/like", protect, likePost);
router.post("/:id/comment", protect, addComment);

module.exports = router;