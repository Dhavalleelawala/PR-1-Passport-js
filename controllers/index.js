const User = require("../models/user.model");
const bcrypt = require("bcrypt");
const nodemailer = require('nodemailer');
require('dotenv').config();
let temUser = {};
let otp = null;

exports.signupPage = (req, res) => {
  return res.render("./pages/signup");
};

exports.signup = async (req, res) => {
  try {
    req.body.password = await bcrypt.hash(req.body.password, 10);
    temUser = req.body;
    
    otp = Math.floor(100000 + Math.random() * 900000);
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: "rw6.dhaval.pl@gmail.com",
        pass: process.env.PASS,
      },
    });

    const info = await transporter.sendMail({
    from: '<rw6.dhaval.pl@gmail.com>',
    to: req.body.email,
    subject: "OTP verification",
    html: `
        <h3>OTP is: ${otp}</h3>
    `, // HTML body
  });

  console.log("Message sent:", info.messageId);

   
    return res.redirect("/verifyotp");
  } catch (error) {
    console.log(error.message);
  }
};

exports.homePage = (req, res) => {
  return res.render("index");
};

exports.loginPage = (req, res) => {
  return res.render("./pages/login");
};

exports.logout = (req, res) => {
  req.logOut(() => {
    return res.redirect("/");
  });
};

exports.profilePage = (req, res) => {
  return res.render("./pages/profile");
};

exports.changePassPage = (req, res) => {
  return res.render("./pages/changePass");
};

exports.changePass = async (req, res) => {
  let { id } = req.params;
  const { oldPassword, newPassword, confirmPassword } = req.body;

  let user = await User.findById(id);

  let isValid = await bcrypt.compare(oldPassword, user.password);

  if (isValid) {
    if (newPassword == confirmPassword) {
      user.password = await bcrypt.hash(newPassword, 10);
      await user.save();
      req.flash("success", "Password change Successfully.");
      return res.redirect("/login");
    } else {
      req.flash("error", "New Password and confirm Password not match.");
      return res.redirect(req.get("Referrer") || "/");
    }
  } else {
    req.flash("error", "Old Password Not Match.");
    return res.redirect(req.get("Referrer") || "/");
  }
};

exports.verifyOtpPage = (req, res) => {
  return res.render("./pages/verifyotp");
};

exports.verifyOtp = async (req, res) => {
  try {
    if (otp == req.body.otp) {
      console.log("otp verify");
      await User.create({ ...temUser });
      console.log("User created.");
      return res.redirect("/login");
    } else {
      console.log("otp NOT verify");
      return res.redirect(req.get("Referrer") || "/");
    }
  } catch (error) {
    console.log(error.message);
    return res.redirect(req.get("Referrer") || "/");
  }
};
