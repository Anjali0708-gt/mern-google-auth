import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import passport from 'passport';
import apirouter from './route/api.js';
import authrouter from './route/auth.js';
import './config/passport.js'; // Google strategy

dotenv.config();
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(passport.initialize()); // Important for use middleware

// MongoDB connection
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("Connected to DB"))
  .catch((e) => console.log("Error connecting to DB:", e));

// Routes
app.use("/auth", authrouter); // Google login routes
app.use("/api/google", apirouter);  // API / protected routes

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);