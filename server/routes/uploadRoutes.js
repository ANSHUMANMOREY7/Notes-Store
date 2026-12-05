const express = require("express");
const router = express.Router();
const multer = require("multer");
const authMiddleware = require("../middleware/authMiddleware");
const Note = require("../models/Note");
const {
  uploadNote,
  deleteNote,
  getStats,
} = require("../controllers/uploadController");

const storage = multer.memoryStorage();

const upload = multer({
  storage: storage,

  limits: {
    fileSize: 10 * 1024 * 1024,
  },

  fileFilter: (req, file, cb) => {
    if (file.mimetype !== "application/pdf") {
      return cb(new Error("Only PDF files are allowed"));
    }

    cb(null, true);
  },
});

// Get storage statistics
router.get("/stats", authMiddleware, getStats);

// Get all notes
router.get("/", async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: "Error fetching notes" });
  }
});

// Delete a note
router.delete("/:id", authMiddleware, deleteNote);

// Upload a PDF
router.post("/upload", authMiddleware, (req, res, next) => {
  upload.single("file")(req, res, (err) => {
    if (err) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(413).json({
          message: "PDF file size must not exceed 10 MB",
        });
      }

      return res.status(400).json({
        message: err.message || "Invalid file upload",
      });
    }

    next();
  });
}, uploadNote);
module.exports = router;