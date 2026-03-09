const Book = require("../models/Book");
const express = require("express");
const router = express.Router();


// Add Book

router.post("/add", async (req, res) => {
  try {

    const newBook = new Book({
      title: req.body.title,
      author: req.body.author,
      price: req.body.price,
      publishedYear: req.body.publishedYear,
      user: req.body.userId
    });

    const savedBook = await newBook.save();

    res.json({
      message: "Book added successfully",
      book: savedBook
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all books
router.get("/all", async (req, res) => {
  try {

    const books = await Book.find();

    res.json(books);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Update book
router.put("/:id", async (req, res) => {
  try {

    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      message: "Book updated",
      book: updatedBook
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Delete book
router.delete("/:id", async (req, res) => {
  try {

    await Book.findByIdAndDelete(req.params.id);

    res.json({
      message: "Book deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;