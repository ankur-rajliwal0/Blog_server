import Comment from "../models/Comment.js";
import Blog from "../models/Blog.js";

// GET COMMENTS
export const getComments = async (
  req,
  res
) => {
  try {
    const comments =
      await Comment.find({
        blog: req.params.blogId,
      })
        .populate(
          "user",
          "name"
        )
        .sort({
          createdAt: -1,
        });

    res.json({
      comments,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// CREATE COMMENT
export const createComment = async (
  req,
  res
) => {
  try {
    const { content } =
      req.body;

    if (!content) {
      return res.status(400).json({
        message:
          "Comment is required",
      });
    }

    const blog =
      await Blog.findById(
        req.params.blogId
      );

    if (!blog) {
      return res.status(404).json({
        message:
          "Blog not found",
      });
    }

    const comment =
      await Comment.create({
        content,
        blog: req.params.blogId,
        user: req.user._id,
      });

    const populatedComment =
      await Comment.findById(
        comment._id
      ).populate(
        "user",
        "name"
      );

    res.status(201).json({
      message:
        "Comment added",

      comment:
        populatedComment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getAllComments = async (req, res) => {
  try {
    const comments = await Comment.find()
      .populate("user", "name")
      .populate("blog", "title")
      .sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      comments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE COMMENT
export const deleteComment = async (
  req,
  res
) => {
  try {
    const comment =
      await Comment.findById(
        req.params.id
      );

    if (!comment) {
      return res.status(404).json({
        message:
          "Comment not found",
      });
    }

    const isOwner =
      comment.user.toString() ===
      req.user._id.toString();

    const isAdmin =
      req.user.role ===
      "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        message:
          "You cannot delete this comment",
      });
    }

    await comment.deleteOne();

    res.json({
      message:
        "Comment deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};