import Category from "../models/Category.js";

// GET CATEGORIES
export const getCategories = async (
  req,
  res
) => {
  try {
    const categories =
      await Category.find().sort({
        createdAt: -1,
      });

    res.json({
      categories,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// CREATE CATEGORY
export const createCategory = async (
  req,
  res
) => {
  try {
    const {
      name,
      description,
    } = req.body;

    if (!name) {
      return res.status(400).json({
        message:
          "Category name is required",
      });
    }

    const exists =
      await Category.findOne({
        name,
      });

    if (exists) {
      return res.status(400).json({
        message:
          "Category already exists",
      });
    }

    const category =
      await Category.create({
        name,
        description,
      });

    res.status(201).json({
      message:
        "Category created",
      category,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE CATEGORY
export const updateCategory = async (
  req,
  res
) => {
  try {
    const category =
      await Category.findById(
        req.params.id
      );

    if (!category) {
      return res.status(404).json({
        message:
          "Category not found",
      });
    }

    category.name =
      req.body.name ||
      category.name;

    category.description =
      req.body.description ??
      category.description;

    await category.save();

    res.json({
      message:
        "Category updated",
      category,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE CATEGORY
export const deleteCategory = async (
  req,
  res
) => {
  try {
    const category =
      await Category.findById(
        req.params.id
      );

    if (!category) {
      return res.status(404).json({
        message:
          "Category not found",
      });
    }

    await category.deleteOne();

    res.json({
      message:
        "Category deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};