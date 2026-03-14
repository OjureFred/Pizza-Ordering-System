import express from "express";
import { pool } from "../db";

const router = express.Router();

//Get all pizzas
router.get("/", async (req, res) => {
    try {
        const result = await pool.query("SELECT id, name, description, price, image_url FROM pizzas ORDER BY name");
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error fetching pizzas" });
    }
});

//Get single pizza by ID
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query("SELECT * FROM pizzas WHERE id = $1", [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Pizza not found" });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error fetching pizza" });
    }
});

//Create a new pizza
router.post("/", async (req, res) => {
    try {
        const { name, description, price, image_url } = req.body;
        const result = await pool.query("INSERT INTO pizzas (name, description, price, image_url) VALUES ($1, $2, $3, $4) RETURNING *", [name, description, price, image_url]);
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error creating pizza" });
    }
});

//Update a pizza
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price, image_url } = req.body;
        const result = await pool.query("UPDATE pizzas SET name = $1, description = $2, price = $3, image_url = $4 WHERE id = $5 RETURNING *", [name, description, price, image_url, id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Pizza not found" });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error updating pizza" });
    }
});

//Delete a pizza
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query("DELETE FROM pizzas WHERE id = $1 RETURNING *", [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Pizza not found" });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error deleting pizza" });
    }
});

//Create order
router.post("/orders", async (req, res) => {
    try {
        const { customer_name, customer_email, pizza_ids, total_amount } = req.body;
        const result = await pool.query("INSERT INTO orders (customer_name, customer_email, pizza_ids, total_amount, status) VALUES ($1, $2, $3, $4, $5) RETURNING *", [customer_name, customer_email, pizza_ids, total_amount, 'pending']);
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error creating order" });
    }
});

export default router;
