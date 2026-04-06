import express from "express";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { authMiddleware } from "./middleware/auth";
import recordRoutes from "./routes/recordRoutes";
import dashboardRoutes from "./routes/dashboardRoutes";

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Routes
app.use("/api/records", recordRoutes);
app.use("/api/dashboard", dashboardRoutes);

// ✅ Home route
app.get("/", (req, res) => {
  res.send("Finance Backend Running 🚀");
});

// ✅ Register API
app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword, role: "ADMIN", status: "ACTIVE" },
    });

    const { password: _, ...userData } = user;
    res.json({ success: true, user: userData });
  } catch (error) {
    res.status(500).json({ error: "User creation failed" });
  }
});

// ✅ Login API
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ error: "Invalid password" });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      "secretkey",
      { expiresIn: "1h" }
    );

    const { password: _, ...userData } = user;

    res.json({
      message: "Login successful",
      token,
      user: userData,
    });
  } catch (error) {
    res.status(500).json({ error: "Login failed" });
  }
});

// ✅ GET Profile (Protected)
app.get("/profile", authMiddleware, (req: any, res) => {
  res.json({
    message: "Profile fetched successfully",
    user: req.user,
  });
});

// ✅ POST Profile (Protected - Update Profile)
app.post("/profile", authMiddleware, async (req: any, res) => {
  try {
    const { name, email } = req.body;
    const userId = req.user.userId;

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        name: name || req.user.name,
        email: email || req.user.email,
      },
    });

    const { password: _, ...userData } = updatedUser;

    res.json({
      success: true,
      message: "Profile updated successfully",
      user: userData,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Profile update failed",
      error: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});