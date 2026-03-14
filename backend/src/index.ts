import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pizzaRoutes from "./routes/pizzas";
import { pool } from "./db";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

//Middleware
app.use(cors());
app.use(express.json());

//Routes
app.use("/api/pizzas", pizzaRoutes);

//Health check
app.get("/health", (req, res) => {
    res.json({ status: 'healthy', timestamp: new Date().toISOString(), message: "Pizza Ordering System Backend is running" });
});

//Start server
pool.connect()
    .then(() => {
        console.log(" ✅ Connected to database");
        app.listen(PORT, () => {
            console.log(`🍕 Pizza API running on port ${PORT}`);
            console.log(`📡 Environment: ${process.env.NODE_ENV || 'development'}`);
        });
    })
    .catch((err) => {
        console.error(" ❌ Unexpected error on idle client", err);
        process.exit(1);
    });