import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";

async function register(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).send({
        success: false,
        message: "All fields are required!!!",
      });
    }

    const userData = await userModel.findOne({ email: email });

    if (userData) {
      return res.status(400).send({
        success: false,
        message: "Email already registered!!!",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new userModel({
      name: name,
      email: email,
      password: hashedPassword,
    });

    const newUserData = await newUser.save();

    return res.send({
      success: true,
      message: "User Registered Successfully...",
      data: newUserData,
    });
  } catch (err) {
    console.log("ERROR: ", err.message);
    return res.status(500).send({
      success: false,
      message: "Registration Failed!!!",
    });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email: email });

    if (!user) {
      return res.status(400).send({
        success: false,
        message: "Email or Password is Invalid!!!",
      });
    }

    const dbPassword = user.password;
    const isPasswordMatch = await bcrypt.compare(password, dbPassword);

    if (!isPasswordMatch) {
      return res.status(400).send({
        success: false,
        message: "Email or Password is Invalid!!!",
      });
    }

    const jwtPayload = {
      id: user._id,
      name: user.name,
      email: user.email,
    };

    const token = jwt.sign(jwtPayload, process.env.JWT_SECRET_KEY, {
      expiresIn: process.env.JWT_EXPIRY,
    });

    const isProduction = process.env.MODE == "production";
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
    });

    return res.send({
      success: true,
      message: "Login Successfully...",
      data: jwtPayload,
    });
  } catch (err) {
    console.log("ERROR: ", err.message);
    return res.status(500).send({
      success: false,
      message: "Login Failed!!!",
    });
  }
}

async function logout(req, res) {
  try {
    const isProduction = process.env.MODE == "production";
    res.clearCookie("token", {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
    });
    return res.send({
      success: true,
      message: "Logout Successfully...",
    });
  } catch (err) {
    console.log("ERROR: ", err.message);
    return res.status.send({
      success: false,
      message: "Logout Failed!!!",
    });
  }
}

async function getUser(req, res) {
  try {
    const { id } = req.params;
    const user = await userModel.findById(id);
    return res.send({
      success: true,
      message: "Success",
      data: user,
    });
  } catch (err) {
    console.log("ERROR: ", err.message);
    return res.status(500).send({
      success: false,
      message: "Something Went Wrong!!!",
    });
  }
}

async function getMe(req, res) {
  try {
    return res.send({
      success: true,
      message: "User Data Fetch Successfully...",
      data: req.user,
    });
  } catch (err) {
    return res.status(500).send({
      success: false,
      message: err.message,
    });
  }
}

async function updatePassword(req, res) {
  try {
    const { oldPassword, newPassword } = req.body;
    const user = await userModel.findById(req.user.id);

    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User Not Found!!!",
      });
    }

    const comparePassword = await bcrypt.compare(oldPassword, user.password);

    if (!comparePassword) {
      return res.status(400).send({
        success: false,
        message: "Password not matched!!!",
      });
    }

    const hashedNewPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedNewPassword;
    await user.save();

    return res.send({
      success: true,
      message: "Password Updated Successfully...",
    });
  } catch (err) {
    return res.status(500).send({
      success: false,
      message: err.message,
    });
  }
}
export { register, login, logout, getUser, getMe, updatePassword };
