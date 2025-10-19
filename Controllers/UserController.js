import User from "../Models/UserModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.json({ success: false, message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });

    res.json({ success: true, message: "User registered successfully", user });
  } catch (error) {
    res.json({ success: false, message: error.message });
    console.log(error);    
  }
};

export const login = async(req, res) => {
     try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.json({ success: false, message: "Invalid Credential" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.json({ success: false, message: "Invalid Credential" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res
      .cookie("token", token)
      .json({ success: true, message: "Login successful", user });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
}

export const logout = async (req, res) => {
  await res.clearCookie("token").json({ success: true, message: "Logged out successfully" });
};
