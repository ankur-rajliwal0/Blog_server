import Blog from "../models/Blog.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

const uploadToCloudinary = (buffer) => {
  return new Promise(
    (resolve, reject) => {
      const stream =
        cloudinary.uploader.upload_stream(
          {
            folder: "blog-images",
          },
          (error, result) => {
            if (error) {
              reject(error);
            } else {
              resolve(result);
            }
          }
        );

      streamifier
        .createReadStream(buffer)
        .pipe(stream);
    }
  );
};

// GET ALL BLOGS
export const getBlogs = async (
  req,
  res
) => {
  try {
    const blogs = await Blog.find()
      .populate(
        "category",
        "name"
      )
      .populate(
        "author",
        "name"
      )
      .sort({
        createdAt: -1,
      });

    res.json({
      blogs,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET SINGLE BLOG
export const getBlogById = async (
  req,
  res
) => {
  try {
    const blog =
      await Blog.findById(
        req.params.id
      )
        .populate(
          "category",
          "name"
        )
        .populate(
          "author",
          "name"
        );

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    res.json({
      blog,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// CREATE BLOG
export const createBlog = async (
  req,
  res
) => {
  try {

    
    const {
      title,
      content,
      category,
    } = req.body;

    if (
      !title ||
      !content ||
      !category
    ) {
      return res.status(400).json({
        message:
          "Title, content and category are required",
      });
    }

    let imageUrl = "";

    if (req.file) {
      const result =
        await uploadToCloudinary(
          req.file.buffer
        );

      imageUrl =
        result.secure_url;
    }

    const blog =
      await Blog.create({
        title,
        content,
        category,
        author: req.user._id,
        image: imageUrl,
      });

    const populatedBlog =
      await Blog.findById(
        blog._id
      )
        .populate(
          "category",
          "name"
        )
        .populate(
          "author",
          "name"
        );

    res.status(201).json({
      message:
        "Blog created successfully",

      blog: populatedBlog,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE BLOG
export const updateBlog = async (
  req,
  res
) => {
  try {
    const blog =
      await Blog.findById(
        req.params.id
      );

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    const {
      title,
      content,
      category,
    } = req.body;

    blog.title =
      title || blog.title;

    blog.content =
      content || blog.content;

    blog.category =
      category || blog.category;

    if (req.file) {
      const result =
        await uploadToCloudinary(
          req.file.buffer
        );

      blog.image =
        result.secure_url;
    }

    await blog.save();

    res.json({
      message:
        "Blog updated successfully",

      blog,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE BLOG
export const deleteBlog = async (
  req,
  res
) => {
  try {
    const blog =
      await Blog.findById(
        req.params.id
      );

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    await blog.deleteOne();

    res.json({
      message:
        "Blog deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};