const Router = require("express");
const router = Router();
const multer = require("multer");
const xlsx = require("xlsx");
const path = require("path");
const fs = require("fs");

// Set up Multer for handling file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Use /tmp directory for file uploads (since it's writable in Vercel)
    const uploadDir = path.join("/tmp", "files");

    // Ensure the directory exists (only for local or non-serverless environments)
    // In Vercel, the /tmp directory will be created automatically
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // Ensure unique file names
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // Optional: 10MB size limit
}).single("file");

// POST endpoint to handle file upload and processing
router.post("/", (req, res) => {
  upload(req, res, (err) => {
    if (err) {
      // Handle Multer errors (e.g., file size, invalid file type)
      return res.status(400).send(`Multer error: ${err.message}`);
    }

    if (!req.file) {
      // No file uploaded
      return res.status(400).send("No file uploaded.");
    }

    // The file will be stored in /tmp/files/ and we can now process it
    const filePath = path.join("/tmp", "files", req.file.filename);
    console.log(`File uploaded successfully: ${filePath}`);

    // Check if the file exists in the /tmp directory
    if (!fs.existsSync(filePath)) {
      return res.status(500).send("File upload failed: File not saved.");
    }

    // Ensure the file is an Excel file
    const fileExtension = path.extname(req.file.originalname).toLowerCase();

    if (fileExtension !== ".xlsx" && fileExtension !== ".xls") {
      return res.status(400).send("Please upload a valid Excel file.");
    }

    try {
      const workbook = xlsx.readFile(filePath);
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const jsonData = xlsx.utils.sheet_to_json(sheet);

      res.json({
        message: "File uploaded and parsed successfully",
        data: jsonData,
      });
    } catch (error) {
      console.error("Error reading the Excel file:", error);
      res.status(500).send("Error processing the Excel file");
    }
  });
});

module.exports = router;
