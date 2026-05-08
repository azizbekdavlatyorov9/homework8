const uuid = require("uuid");
const { read_file, write_file } = require("../fs/file-manager");

// Get all products
const getAllProducts = async (req, res) => {
  try {
    const products = read_file("products.json");

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get one product
const getOneProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const products = read_file("products.json");
    const foundedProduct = products.find((item) => item.id === id);

    if (!foundedProduct) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(foundedProduct);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Add new product
const addProduct = async (req, res) => {
  try {
    const { title, price, quantity } = req.body;
    const products = read_file("products.json");

    products.push({
      id: uuid.v4(),
      title,
      price,
      quantity,
    });

    write_file("products.json", products);

    res.status(201).json({
      message: "Added Product"
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update product
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, price, quantity } = req.body;
    const products = read_file("products.json");
    const foundedProduct = products.find((item) => item.id === id);

    if (!foundedProduct) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    products.forEach((product) => {
      if(product.id === id){
        product.title = title ? title : product.title;
        product.price = price ? price : product.price;
        product.quantity = quantity ? quantity : product.quantity;

      }
    })
    write_file("products.json", products);

    res.status(201).json({
      message: "Updated Product"
    })

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete product
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const products = read_file("products.json");
    const foundedProduct = products.find((item) => item.id === id);

    if (!foundeProduct) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    products.forEach((product, idx) => {
      if(product.id === id){
        products.splice(idx, 1)
      }
    })
    write_file("products.json", products);

    res.status(201).json({
      message: "Deleted Product"
    })

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAllProducts,
  getOneProduct,
  addProduct,
  updateProduct,
  deleteProduct,
};
