const Product = require("../models/product.model");
const httpStatusCode = require("../utils/httpStatusCode");

class ProductController {
  // Create Product
  async createProduct(req, res) {
    try {
      const { name, description, price, category, inStock } = req.body;

      if (!name || !price) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "Name and Price are required",
        });
      }

      const product = await Product.create({
        name,
        description,
        price,
        category,
        inStock,
      });

      return res.status(httpStatusCode.CREATED).json({
        success: true,
        message: "Product created successfully",
        data: product,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Show all products
  async getAllProducts(req, res) {
    try {
      const products = await Product.find();

      return res.status(httpStatusCode.OK).json({
        success: true,
        count: products.length,
        data: products,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Show one product
  async getProductById(req, res) {
    try {
      const product = await Product.findById(req.params.id);

      if (!product) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Product not found",
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        data: product,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Update a product
  async updateProduct(req, res) {
    try {
      const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });

      if (!product) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Product not found",
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Product updated",
        data: product,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  // Delete a product
  async deleteProduct(req, res) {
    try {
      const product = await Product.findByIdAndDelete(req.params.id);

      if (!product) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Product not found",
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Product deleted",
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new ProductController();
