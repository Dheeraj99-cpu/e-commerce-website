// routes/file.routes.js
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const Grid = require("gridfs-stream");

const mongoURI = "mongodb://127.0.0.1:27017/ecommerce";
const conn = mongoose.connection;
let gfs;

conn.once("open", () => {
  gfs = Grid(conn.db, mongoose.mongo);
  gfs.collection("uploads");
});

// Get file by filename
router.get("/:filename", (req, res) => {
  gfs.files.findOne({ filename: req.params.filename }, (err, file) => {
    if (!file || file.length === 0) {
      return res.status(404).json({ message: "File not found" });
    }

    // Check if image
    if (
      file.contentType === "image/jpeg" ||
      file.contentType === "image/png" ||
      file.contentType === "image/jpg"
    ) {
      const readstream = gfs.createReadStream(file.filename);
      readstream.pipe(res);
    } else {
      res.status(404).json({ message: "Not an image" });
    }
  });
});

module.exports = router;
