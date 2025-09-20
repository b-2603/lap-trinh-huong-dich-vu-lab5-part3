exports.deleteProductByPost = async (req, res) => {
    const { id } = req.body;
    await Product.findByIdAndDelete(id);
    res.redirect("/products");
};
exports.showCreateForm = async (req, res) => {
    const suppliers = await Supplier.find();
    res.render("products/form", { product: null, suppliers });
};

const Product = require("../models/Product");
const Supplier = require("../models/Supplier");

exports.listProducts = async (req, res) => {
    const { search, supplierId } = req.query;
    let filter = {};
    if (search) filter.name = { $regex: search, $options: "i" };
    if (supplierId) filter.supplier = supplierId;
    const products = await Product.find(filter).populate("supplier");
    const suppliers = await Supplier.find();
    res.render("products/index", {
        products: products.map(p => ({
            id: p._id,
            name: p.name,
            price: p.price,
            quantity: p.quantity,
            supplierId: p.supplier?._id,
            supplierName: p.supplier?.name || ""
        })),
        suppliers,
        search,
        supplierId
    });
};

exports.createProduct = async (req, res) => {
    const { name, price, quantity, supplierId } = req.body;
    await Product.create({ name, price, quantity, supplier: supplierId });
    res.redirect("/products");
};

exports.deleteProduct = async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect("/products");
};
