import Products from '../models/products.model.js';
import asyncHandler from '../utils/asyncHandler.js';


//CREATE PRODUCT

const createProduct = asyncHandler(async (req, res) => {
  const { productId, title, price, description, category, image, rating } = req.body;

  if (!productId || !title || !price || !category) {
    return res.status(400).json({
      success: false,
      message: 'productId, title, price, and category are required',
    });
  }


  const productExist = await Products.findOne({ productId });
  if (productExist) {
    return res.status(400).json({
      success: false,
      message: 'Product already exists',
    });
  }

  const product = await Products.create({
    productId,
    title,
    price,
    description,
    category,
    image,
    rating,
  });

  return res.status(201).json({
    success: true,
    message: 'Product created successfully',
    product,
  });
});


 //GET ALL PRODUCTS

const getAllProduct = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const filter = req.query.category
    ? { category: req.query.category }
    : {};

  const products = await Products.find(filter)
    .skip(skip)
    .limit(limit);

  const total = await Products.countDocuments(filter);

  res.status(200).json({
    success: true,
    page,
    total,
    products,
  });
});


// GET PRODUCT BY ID
 
const getProductById = asyncHandler(async (req, res) => {
  const pId = req.params.id;

  const product = await Products.findById(pId);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found',
    });
  }

  return res.status(200).json({
    success: true,
    product,
  });
});


//UPDATE PRODUCT

const updateProduct = asyncHandler(async (req, res) => {
  const pId = req.params.id;

  const updatedProduct = await Products.findByIdAndUpdate(
    pId,
    req.body,
    {
      new: true,
    }
  );

  if (!updatedProduct) {
    return res.status(404).json({
      success: false,
      message: 'Product not found',
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Product updated successfully',
    updatedProduct,
  });
});



//DELETE PRODUCT

const deleteProduct = asyncHandler(async (req, res) => {
  const pId = req.params.id;

  const deletedProduct = await Products.findByIdAndDelete(pId);

  if (!deletedProduct) {
    return res.status(404).json({
      success: false,
      message: 'Product not found',
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Product deleted successfully',
  });
});

export {
  createProduct,
  getAllProduct,
  getProductById,
  updateProduct,
  deleteProduct,
};
