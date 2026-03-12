const express = require("express");
const router = express.Router();

const Book = require("../models/Book");

// Add book
router.post("/", async (req, res) => {
    try {
        const book = await Book.create(req.body);
        res.status(201).json(book);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get all books
router.get("/", async (req, res) => {
    try {
        const books = await Book.find();
        res.status(200).json(books);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET book by ID
router.get("/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
        return res.status(404).json({ message: "Book not found" });
        }

        res.status(200).json(book);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
        );

        res.status(200).json(book);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE book by ID
router.delete("/:id", async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
        return res.status(404).json({ message: "Book not found" });
        }

        res.status(200).json({ message: "Book deleted successfully" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
module.exports = router;