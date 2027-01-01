import User from "../models/auth.model.js";
import bcrypt from "bcryptjs";
import { authToken } from "../lib/auth.token.js";

// =====================================
// COOKIE OPTIONS
// =====================================
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: "/",
};

// =====================================
// USER SIGNUP
// =====================================
export const signUp = async (req, res) => {
  try {
    const { username, email, password, fullname } = req.body;

    // 1. Required fields validation
    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Username, email and password are required",
      });
    }

    // 2. Type validation
    if (
      typeof username !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      (fullname !== undefined && typeof fullname !== "string")
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid input data",
      });
    }

    // 3. Normalize input
    const cleanUsername = username.trim().toLowerCase();
    const cleanEmail = email.trim().toLowerCase();
    const cleanFullname = fullname?.trim() || "";

    // 4. Username validation
    if (!/^[a-z0-9_]{3,30}$/.test(cleanUsername)) {
      return res.status(400).json({
        success: false,
        message: "Username must be 3-30 characters",
      });
    }

    // 5. Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (cleanEmail.length > 254 || !emailRegex.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email",
      });
    }

    // 6. Password validation
    if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters and at most 72 bytes",
      });
    }

    // 7. Fullname validation
    if (
      cleanFullname.length > 80 ||
      (cleanFullname && cleanFullname.length < 2)
    ) {
      return res.status(400).json({
        success: false,
        message: "Full name must be 2-80 characters",
      });
    }

    // 8. Check existing user
    const existingUser = await User.findOne({
      $or: [{ username: cleanUsername }, { email: cleanEmail }],
    }).select("username email");

    if (existingUser) {
      const message =
        existingUser.username === cleanUsername
          ? "Username already exists"
          : "Email already exists";

      return res.status(409).json({
        success: false,
        message,
      });
    }

    // 9. Password hashing
    const saltRounds = Number(process.env.SALT_ROUNDS_PASSWORD || 12);

    if (!Number.isInteger(saltRounds) || saltRounds < 10 || saltRounds > 14) {
      throw new Error("Invalid password hashing configuration");
    }

    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 10. Create user
    const user = await User.create({
      username: cleanUsername,
      email: cleanEmail,
      password: hashedPassword,
      fullname: cleanFullname,
    });

    // 11. Generate JWT
    const token = authToken(user._id);

    // 12. Set cookie
    res.cookie("token", token, cookieOptions);

    // 13. Success response
    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        fullname: user.fullname,
        profilePic: user.profilePic,
      },
      token,
    });
  } catch (error) {
    console.error("Signup Error:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Username or email already exists",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Invalid user information",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// =====================================
// USER SIGNIN
// =====================================
export const signIn = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Required fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // 2. Type validation
    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid input data",
      });
    }

    // 3. Normalize email
    const cleanEmail = email.trim().toLowerCase();

    // 4. Find user and get password
    const user = await User.findOne({
      email: cleanEmail,
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // 5. Compare password
    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // 6. Generate JWT
    const token = authToken(user._id);

    // 7. Set cookie
    res.cookie("token", token, cookieOptions);

    // 8. Success response
    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        fullname: user.fullname,
        profilePic: user.profilePic,
      },
      token,
    });
  } catch (error) {
    console.error("Signin Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// =====================================
// USER LOGOUT
// =====================================
export const logOut = async (req, res) => {
  try {
    // Clear authentication cookie
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    console.error("Logout Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
