const express = require("express");

const router = express.Router();

const commentController = require("../controller/commentController");

router.post("/:blogId", commentController.addComment);

router.get("/:blogId", commentController.getComments);

router.delete("/:id", commentController.deleteComment);

module.exports = router;