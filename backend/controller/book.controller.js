
const mongoose = require("mongoose");
const Book = require("../models/book.models");

// Get all books
const getBooks = async (req, res) => {
  try {
    const books = await Book.find();

    return res.status(200).json(books);
  } catch (error) {
    console.error("Get books error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get books",
      error: error.message,
    });
  }
};

// Get book by MongoDB ObjectId
const getBookID = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID",
      });
    }

    // Find book using MongoDB _id
    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    return res.status(200).json({
      success: true,
      book,
    });

  } catch (error) {
    console.error("Get book by ID error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get book",
      error: error.message,
    });
  }
};

module.exports = {
  getBooks,
  getBookID,
};
