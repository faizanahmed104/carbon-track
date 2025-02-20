const Router = require("express");
const router = Router();
const {
  getCachedData,
  getCalculatedData,
} = require("../../services/dataCache");
const multer = require("multer");
const xlsx = require("xlsx");
const path = require("path");
const fs = require("fs");
const { emissionsData } = require("../../epa");
const data = getCachedData();
const mappedData = getCalculatedData();

function getQuarter(monthName) {
  // Define the months in an array
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  // Convert the month name to lowercase and find the corresponding index
  const monthIndex = months.indexOf(
    monthName.charAt(0).toUpperCase() + monthName.slice(1).toLowerCase()
  );

  // Check if the month is valid (should return an index between 0 and 11)
  if (monthIndex === -1) {
    return "Invalid month name. Please provide a valid month name (e.g., January, February).";
  }

  // Determine the quarter based on the month index
  if (monthIndex >= 0 && monthIndex <= 2) {
    return "Q1";
  } else if (monthIndex >= 3 && monthIndex <= 5) {
    return "Q2";
  } else if (monthIndex >= 6 && monthIndex <= 8) {
    return "Q3";
  } else {
    return "Q4";
  }
}
function sumValuesByMonthAndYear(data) {
  // Use reduce to accumulate the sums based on month and year
  const result = data.reduce((acc, current) => {
    // Create a unique key combining month and year
    const key = `${current.Month}-${current.Year}`;

    // If the key already exists, add the value to the existing sum
    if (acc[key]) {
      acc[key].value += current["Fuel Quantity (Physical Units)"];
    } else {
      // Otherwise, create a new entry with the current value
      acc[key] = {
        value: current["Fuel Quantity (Physical Units)"],
        ...current,
      };
    }

    return acc;
  }, {});

  // Convert the accumulated object into an array
  return Object.values(result);
}

// Set up Multer for handling file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join("src", "files");
    // Ensure the directory exists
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
router.post("/upload", (req, res) => {
  upload(req, res, (err) => {
    if (err) {
      // Handle Multer errors (e.g., file size, invalid file type)
      return res.status(400).send(`Multer error: ${err.message}`);
    }

    if (!req.file) {
      // No file uploaded
      return res.status(400).send("No file uploaded.");
    }

    // Check if the file exists in the expected directory
    const filePath = path.join("src", "files", req.file.filename);
    if (!fs.existsSync(filePath)) {
      return res.status(500).send("File upload failed: File not saved.");
    }

    console.log(`File uploaded successfully: ${filePath}`);

    // If the file exists, parse the Excel file (if it's an Excel file)
    const fileExtension = path.extname(req.file.originalname).toLowerCase();
    if (fileExtension !== ".xlsx" && fileExtension !== ".xls") {
      return res.status(400).send("Please upload a valid Excel file.");
    }
    //514,720
    try {
      const workbook = xlsx.readFile(filePath);
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const jsonData = xlsx.utils.sheet_to_json(sheet);
      //   const calculatedData=sumValuesByMonthAndYear(jsonData)
      //   console.log('getCalculatedData length',mappedData?.length)

      const newData = data ?? []; //data?.filter(item=>item.Scope!=='Scope 1' &&item?.Category!=='Stationary Combustion')??[]
      const updatedData = jsonData.map((row) => {
        // const unitType=row['Unit Type']??'MMBTU'
        const fuelType = row["Fuel Type"];
        const quantity = row["Fuel Quantity (Physical Units)"] ?? 0; //removeCommas(row['Fuel Quantity (Physical Units)']??1)
        // console.log('row',row['Fuel Quantity (Physical Units)'])
        let combustionValue = 0;
        let selectedFuel = mappedData?.find(
          (item) => item["Fuel Type"].toLowerCase() === fuelType
        );
        combustionValue =
          (
            selectedFuel["CO2 Default Emission Factor (kg/TJ)"] * quantity +
            selectedFuel["CH4 Default Emission Factor (kg/TJ)"] * quantity +
            selectedFuel["N2O Default Emission Factor (kg/TJ)"] * quantity
          ).toFixed(6) ?? 0;
        console.log("[combustion value--------------- ", combustionValue);
        // if(unitType==='MMBTU'){
        //    combustionValue= (
        //    (selectedFuel.co2Factor  * quantity) +
        //    (selectedFuel.ch4Factor  * quantity) +
        //    (selectedFuel.n2oFactor  * quantity)
        // ).toFixed(6);
        // }else if (unitType==='per short ton'){
        //     combustionValue= (
        //        (selectedFuel.co2FactorShortTon  * quantity) +
        //        (selectedFuel.ch4FactorShortTon  * quantity) +
        //        (selectedFuel.n2oFactorShortTon  * quantity)
        //     ).toFixed(6);
        // }
        // else{
        //     combustionValue= (
        //         (selectedFuel.co2pg  * quantity) +
        //         (selectedFuel.ch4pg  * quantity) +
        //         (selectedFuel.n2opg  * quantity)
        //     ).toFixed(6);
        // }
        newData.push({
          Scope: "Scope 1",
          Category: "Stationary Combustion",
          Entity: row["Entity"],
          Year: row?.Year,
          Quarter: getQuarter(row?.Month),
          Month: row?.Month,
          "Emission Value (mtCO2e)": combustionValue,
        });

        if (unitType === "MMBTU") {
          combustionValue = (
            selectedFuel.co2Factor * quantity +
            selectedFuel.ch4Factor * quantity +
            selectedFuel.n2oFactor * quantity
          ).toFixed(6);
        } else if (unitType === "per short ton") {
          combustionValue = (
            selectedFuel.co2FactorShortTon * quantity +
            selectedFuel.ch4FactorShortTon * quantity +
            selectedFuel.n2oFactorShortTon * quantity
          ).toFixed(6);
        } else {
          combustionValue = (
            selectedFuel.co2pg * quantity +
            selectedFuel.ch4pg * quantity +
            selectedFuel.n2opg * quantity
          ).toFixed(6);
        }
        newData.push({
          Scope: "Scope 1",
          Category: "Stationary Combustion",
          Entity: row?.Location,
          Year: row?.Year,
          Quarter: getQuarter(row?.Month),
          Month: row?.Month,
          "Emission Value (mtCO2e)": combustionValue,
        });
      });

      // Create a new worksheet with the updated data
      console.log("pushed data", newData.length);
      const newSheet = xlsx.utils.json_to_sheet(newData);

      // Create a new workbook with the modified sheet
      const newWorkbook = xlsx.utils.book_new();
      xlsx.utils.book_append_sheet(newWorkbook, newSheet, "UpdatedData");

      // Define the path for the new Excel file
      //   const newFilePath = path.join(__dirname, '../../../src/files', `dummy.xlsx`);

      const existingFilePath = path.join(
        "/tmp",
        "files",
        "PlaceholderDataFile.xlsx"
      );
      const newFilePath = path.join(
        "/tmp",
        "files",
        "PlaceholderDataFile.xlsx"
      );

      // Check if the file already exists, and if so, delete it
      if (fs.existsSync(existingFilePath)) {
        fs.unlinkSync(existingFilePath); // This deletes the existing file
        console.log("Existing file deleted");
      }
      // Extract headers (keys from the first object)
      const headers = Object.keys(newData[0]);

      // Convert objects to rows (values from each object)
      const rows = newData.map((obj) => Object.values(obj));

      // Combine headers and rows into a single array
      const newDataArray = [headers, ...rows];

      const newWorksheet = xlsx.utils.aoa_to_sheet(newDataArray);
      xlsx.utils.book_append_sheet(newWorkbook, newWorksheet, "Sheet1");

      // Write the new Excel file to disk
      xlsx.writeFile(newWorkbook, newFilePath);

      res.json({
        message: "File uploaded and parsed successfully",
        data: newData,
      });
    } catch (error) {
      console.error("Error reading the Excel file:", error);
      res.status(500).send("Error processing the Excel file");
    }
  });
});
module.exports = router;
