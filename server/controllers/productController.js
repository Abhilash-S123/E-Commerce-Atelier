import Product from "../models/productModel.js";

const addProduct = async (req, res, next) => {
  try {
    const {
      name,
      description,
      price,
      category,
      image,
      stock,
      brand,
      rating,
      numReviews,
      isActive,
    } = req.body;
    if (!name || !description || !price || !category || !image || !stock) {
      const error = new Error("Missing required data");
      error.statusCode = 400;
      throw error;
    }

    const product = await Product.create(
      {name,
      description,
      price,
      category,
      image,
      stock,
      brand,
      rating,
      numReviews,
      isActive}
    );

    res.status(201).json({ status: true });
  } catch (error) {
    next(error);
  }
};

const getAllProduct = async (req, res, next) => {
  try {
    const { category, maxPrice } = req.query;
    const filter = {};
    if (category) {
      filter.category = category;
    }

    if (maxPrice) {
      filter.price = { $lte: Number(maxPrice) };
    }
    const products = await Product.find(filter);
    res.status(200).json({ status: true, products });
  } catch (error) {
    next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
     if (!product) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ status: true, product });
  } catch (error) {
    next(error);
  }
};

const deleteProductById = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ status: true, product });
  } catch (error) {
    next(error);
  }
};

const updateProductById = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!product) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      throw error;
    }
    res.status(201).json({ status: true, product });
  } catch (error) {
    next(error);
  }
};

export {
  getAllProduct,
  addProduct,
  getProductById,
  deleteProductById,
  updateProductById,
};
