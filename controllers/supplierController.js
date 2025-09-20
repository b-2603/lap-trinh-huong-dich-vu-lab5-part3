exports.updateSupplier = async (req, res) => {
    const { id, name, address, phone } = req.body;
    await Supplier.findByIdAndUpdate(id, { name, address, phone });
    res.redirect("/suppliers");
};
exports.showForm = async (req, res) => {
    let supplier = null;
    if (req.query.id) {
        const s = await Supplier.findById(req.query.id);
        if (s) {
            supplier = {
                id: s._id,
                name: s.name,
                address: s.address,
                phone: s.phone
            };
        }
    }
    res.render("suppliers/form", { supplier });
};
exports.deleteSupplierByPost = async (req, res) => {
    const { id } = req.body;
    await Supplier.findByIdAndDelete(id);
    res.redirect("/suppliers");
};
const Supplier = require("../models/Supplier");

exports.listSuppliers = async (req, res) => {
    const suppliers = await Supplier.find();
    res.render("suppliers/index", {
        suppliers: suppliers.map(s => ({
            id: s._id,
            name: s.name,
            address: s.address,
            phone: s.phone
        }))
    });
};

exports.createSupplier = async (req, res) => {
    const { name, address, phone } = req.body;
    await Supplier.create({ name, address, phone });
    res.redirect("/suppliers");
};

exports.deleteSupplier = async (req, res) => {
    await Supplier.findByIdAndDelete(req.params.id);
    res.redirect("/suppliers");
};
