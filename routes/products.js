const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const { isAuthenticated } = require("../middleware/auth");

router.get("/", isAuthenticated, productController.listProducts);
router.get("/form", isAuthenticated, productController.showCreateForm);
router.post("/", isAuthenticated, productController.createProduct);
router.get("/delete/:id", isAuthenticated, productController.deleteProduct);
router.post("/delete", isAuthenticated, productController.deleteProductByPost);

module.exports = router;
