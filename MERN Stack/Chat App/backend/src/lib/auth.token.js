import jwt from "jsonwebtoken";

export const authToken = (authId) => {
  try {
    if (!process.env.JWT_SECRET_KEY) {
      throw new Error("JWT_SECRET_KEY is missing");
    }

    const token = jwt.sign(
      { userId: authId.toString() },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "7d" }
    );

    return token;
  } catch (error) {
    console.error("Token Error:", error.message);
    throw error;
  }
};

