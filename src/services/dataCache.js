const XLSX = require("xlsx");
const fs = require("fs");
const path = require("path");

// Cache for Excel data
let cachedData = null;
let calculatedData = null;

// Function to load and cache the Excel file
const loadExcelData = () => {
  try {
    // Define the path to the file
    let filePath = path.join("src", "files", "./PlaceholderDataFile.xlsx");
    console.log("file path", filePath);
    // Read the file synchronously
    const data = fs.readFileSync(filePath);

    // Parse the Excel file
    const workbook = XLSX.read(data, { type: "buffer" });

    // Get the first sheet
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];

    // Convert sheet to JSON
    cachedData = XLSX.utils.sheet_to_json(sheet);

    // Sanitize the data by removing spaces from column names and ensuring numeric values
    cachedData = cachedData.map((row) => {
      const sanitizedRow = {};
      for (const key in row) {
        if (row.hasOwnProperty(key)) {
          // Sanitize column name by removing spaces
          const sanitizedKey = key.replace(/\s+/g, "");

          let value = row[key];

          // If the column name is "Emission Value (mtCO2e)", convert to number
          if (sanitizedKey === "EmissionValue(mtCO2e)") {
            // Check if the value is numeric and convert it
            if (!isNaN(value)) {
              value = parseFloat(value); // Convert to float
            } else {
              value = 0; // Set to 0 if it's not a valid number
            }
          }

          sanitizedRow[sanitizedKey] = value;
        }
      }
      return sanitizedRow;
    });

    console.log("Excel data loaded, sanitized, and cached.");
  } catch (err) {
    console.error("Error loading Excel file:", err);
  }
};

// Function to load and cache the Excel file
const loadCalculatedData = () => {
  try {
    // Define the path to the file
    let filePath = path.join(
      "src",
      "files",
      "./CT Emissions Factors Database - Scope 1 & 2.xlsx"
    );
    // Read the file synchronously
    const data = fs.readFileSync(filePath);

    // Parse the Excel file
    const workbook = XLSX.read(data, { type: "buffer" });

    // Get the first sheet
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];

    // Convert sheet to JSON
    calculatedData = XLSX.utils.sheet_to_json(sheet);

    // Sanitize the data by removing spaces from column names and ensuring numeric values
    // calculatedData = calculatedData.map((row)=> row);
    calculatedData = calculatedData.map((row) => {
      const sanitizedRow = {};
      for (const key in row) {
        if (row.hasOwnProperty(key)) {
          // Sanitize column name by removing spaces
          const sanitizedKey = key.replace(/\s+/g, "");

          let value = row[key];

          sanitizedRow[sanitizedKey] = value;
        }
      }
      return sanitizedRow;
    });

    console.log("Mapped data has been loaded", calculatedData.length);
  } catch (err) {
    console.error("Error loading Mapped data file:", err);
  }
};

// Load the data immediately when the module is required
loadExcelData();

//Load the calculated data immediately when the module is rqrd
loadCalculatedData();
// Export cached data and the reload function
module.exports = {
  getCachedData: () => cachedData,
  reloadData: loadExcelData,
  getCalculatedData: () => calculatedData,
  reloadCalculatedData: loadCalculatedData,
};
