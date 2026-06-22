const Product = require("../models/Product");
const cloudinary = require("../config/cloudinary");

const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProductById = async (req, res) => {
    try {
        const existingProduct = await Product.findById(req.params.id);
        if (!existingProduct) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json(existingProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock } = req.body;
         let imageUrls = [];
         if(req.file) {
            const result = await cloudinary.uploader.upload(req.file.path);
            console.log(result);
            imageUrls.push(result.secure_url);
         }
         const newProduct = new Product({
            name,
            description,
            price,
            category,
            stock,
            imageurl: imageUrls
         });
         const savedProduct = await newProduct.save();
         res.status(201).json(savedProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock } = req.body;
        const existingProduct = await Product.findById(req.params.id);
        if (existingProduct) {
            existingProduct.name = name || existingProduct.name;
            existingProduct.description = description || existingProduct.description;
            existingProduct.price = price || existingProduct.price;
            existingProduct.category = category || existingProduct.category;
            existingProduct.stock = stock || existingProduct.stock;
             if (req.file) {
                const result = await cloudinary.uploader.upload(req.file.path);
                existingProduct.imageurl = [result.secure_url];
            }
            const updatedProduct = await existingProduct.save();
            res.json(updatedProduct);
        } else {
            res.status(404).json({ message: "Product not found" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const existingProduct = await Product.findById(req.params.id);
        if (existingProduct) {
            await existingProduct.deleteOne();
            res.json({ message: "Product removed" });
        } else {
            res.status(404).json({ message: "Product not found" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
