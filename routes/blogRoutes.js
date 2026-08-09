const express = require("express");

const router = express.Router();

const blogController = require("../controller/blogController");

router.post("/", blogController.createBlog);

router.get("/", blogController.getBlogs);

router.delete("/:id", blogController.deleteBlog);

module.exports = router;