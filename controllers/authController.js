const User = require("../models/User");

exports.getLogin = (req, res) => {
    res.render("auth/login", { error: req.flash("error") });
};

exports.postLogin = async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user || !(await user.comparePassword(password))) {
        req.flash("error", "Sai tài khoản hoặc mật khẩu");
        return res.redirect("/login");
    }
    req.session.user = user;
    res.redirect("/suppliers");
};

exports.getRegister = (req, res) => {
    res.render("auth/register");
};

exports.postRegister = async (req, res) => {
    const { username, password, email, phone } = req.body;
    // Kiểm tra username hoặc email đã tồn tại
    const existingUser = await User.findOne({ $or: [ { username }, { email } ] });
    if (existingUser) {
        return res.render("auth/register", { error: "Tên đăng nhập hoặc email đã tồn tại!" });
    }
    await User.create({ username, password, email, phone });
    res.redirect("/auth/login");
};

exports.logout = (req, res) => {
    req.session.destroy();
    res.redirect("/login");
};
