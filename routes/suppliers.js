const express = require("express");
const router = express.Router();
const supplierController = require("../controllers/supplierController");
const { isAuthenticated } = require("../middleware/auth");

// Danh sách nhà cung cấp
router.get("/", isAuthenticated, supplierController.listSuppliers);
// Form thêm/sửa nhà cung cấp
router.get("/form", isAuthenticated, supplierController.showForm);
// Thêm mới nhà cung cấp
router.post("/", isAuthenticated, supplierController.createSupplier);
// Sửa nhà cung cấp
router.post("/update", isAuthenticated, supplierController.updateSupplier);
// Xóa nhà cung cấp (GET và POST)
router.get("/delete/:id", isAuthenticated, supplierController.deleteSupplier);
router.post("/delete", isAuthenticated, supplierController.deleteSupplierByPost);

module.exports = router;
