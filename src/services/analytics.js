const MONTHS = require("../constants");

function scopeBasedData(data) {
  // Month order array

  // Step 1: Sort data chronologically by year and month using the MONTHS
  const sortedData = data.sort((a, b) => {
    // Sorting by year first, then by month based on the MONTHS array
    const monthA = MONTHS.indexOf(a.Month);
    const monthB = MONTHS.indexOf(b.Month);

    if (a.Year === b.Year) {
      return monthA - monthB;
    }
    return a.Year - b.Year;
  });

  // Step 2: Initialize totals and lists for each scope
  const results = {
    scope1: { total: 0, items: [] },
    scope2: { total: 0, items: [] },
    scope3: { total: 0, items: [] },
  };

  // Step 3: Process the data and categorize it by scope
  sortedData.forEach((entry) => {
    const scopeKey = entry.Scope.toLowerCase().replace(/\s/g, ""); // Normalize scope key (e.g., "Scope 1" -> "scope1")

    // Check if the scope key exists in results and update totals and items
    if (results[scopeKey]) {
      results[scopeKey].total += entry["EmissionValue(mtCO2e)"]; // Add to total emissions
      results[scopeKey].items.push(entry); // Add entry to the corresponding scope list
    }
  });

  return results;
}

function getTotalEmissions(data) {
  // Define the month order
  // const MONTHS = [
  //   "January", "February", "March", "April", "May", "June",
  //   "July", "August", "September", "October", "November", "December"
  // ];

  if (!Array.isArray(data) || data.length === 0) {
    console.error("Input data is not a valid array or is empty.");
    return { emissionsOverTime: [], grandTotalEmissions: 0 };
  }

  // Step 1: Sort the data chronologically by year and month
  const sortedData = data.sort((a, b) => {
    const monthA = MONTHS.indexOf(a.Month.trim());
    const monthB = MONTHS.indexOf(b.Month.trim());

    if (monthA === -1 || monthB === -1) {
      console.error("Invalid month in data:", a.Month, b.Month);
      return 0; // Keep original order for invalid months
    }

    if (a.Year === b.Year) {
      return monthA - monthB;
    }
    return a.Year - b.Year;
  });

  // Step 2: Initialize variables for cumulative calculations
  const emissionsOverTime = [];
  let grandTotalEmissions = 0;

  // Step 3: Calculate emissions over time and prepare the result
  sortedData.forEach((entry) => {
    const {
      Year,
      Month,
      "EmissionValue(mtCO2e)": emissionValue,
      Scope,
      Category,
      Entity,
    } = entry;

    if (typeof emissionValue !== "number" || isNaN(emissionValue)) {
      console.warn("Invalid emission value for entry:", entry);
      return; // Skip invalid entries
    }

    grandTotalEmissions += emissionValue;

    emissionsOverTime.push({
      Year,
      Month,
      Scope,
      Category,
      Entity,
      emissionValue,
      cumulativeTotal: grandTotalEmissions,
      type: `${Month}-${Year}`, // For monthly data (e.g., "January-2024")
    });
  });

  console.log("Sorted Data:", sortedData);
  console.log("Emissions Over Time:", emissionsOverTime);

  return {
    emissionsOverTime,
    grandTotalEmissions,
  };
}

function getCategoryBasedEmissions(data, startDate, endDate) {
  // Convert startDate and endDate to comparable format
  const start = new Date(`${startDate}-01`);
  const end = new Date(`${endDate}-01`);

  // Step 1: Filter data within the date range
  const filteredData = data.filter((entry) => {
    const entryDate = new Date(`${entry.Year}-${entry.Month.trim()}-01`);
    return entryDate >= start && entryDate <= end;
  });

  // Step 2: Initialize a map to store category-wise totals
  const categoryTotals = {};

  // Step 3: Calculate total emissions per category
  filteredData.forEach((entry) => {
    const { Category, "EmissionValue(mtCO2e)": totalEmission } = entry;
    if (!categoryTotals[Category]) {
      categoryTotals[Category] = 0;
    }
    categoryTotals[Category] += totalEmission;
  });

  // Step 4: Calculate overall total emissions
  const overallTotal = Object.values(categoryTotals).reduce(
    (sum, emission) => sum + emission,
    0
  );

  // Step 5: Prepare the results with percentages and sort in descending order
  return Object.entries(categoryTotals)
    .map(([category, total]) => ({
      category,
      totalEmission: total,
      percentage: ((total / overallTotal) * 100).toFixed(2), // Calculate percentage
    }))
    .sort((a, b) => b.totalEmission - a.totalEmission); // Sort by totalEmission in descending order
}

function emissionsOverTime(data, type) {
  // Step 1: Initialize a map to store emissions based on the type
  const emissionsByType = {};

  // Step 2: Loop through the data to calculate emissions
  data.forEach((entry) => {
    const {
      "EmissionValue(mtCO2e)": totalEmission,
      Quarter,
      Year,
      Month,
    } = entry;
    let periodKey;

    // Determine the period key based on the type
    if (type === "month") {
      periodKey = `${Month}-${Year}`;
    } else if (type === "quarter") {
      periodKey = `${Quarter}-${Year}`;
    } else if (type === "year") {
      periodKey = `${Year}`;
    } else {
      throw new Error("Invalid type. Must be 'month', 'quarter', or 'year'.");
    }

    if (!emissionsByType[periodKey]) {
      emissionsByType[periodKey] = 0;
    }
    emissionsByType[periodKey] += totalEmission;
  });

  // Step 3: Convert the emissions map to an array of objects
  const result = Object.entries(emissionsByType).map(
    ([type, emissionValue]) => ({
      type,
      emissionValue,
    })
  );

  // Step 4: Sort the result array in chronological order
  if (type === "month") {
    // Sort by year and month for monthly data
    result.sort((a, b) => {
      const [monthA, yearA] = a.type.split("-");
      const [monthB, yearB] = b.type.split("-");

      // Sort based on month order and year
      return (
        new Date(`${MONTHS.indexOf(monthA) + 1} 1, ${yearA}`) -
        new Date(`${MONTHS.indexOf(monthB) + 1} 1, ${yearB}`)
      );
    });
  } else if (type === "quarter") {
    // Sort by year and quarter for quarterly data
    result.sort((a, b) => {
      const [quarterA, yearA] = a.type.split("-");
      const [quarterB, yearB] = b.type.split("-");
      return yearA - yearB || quarterA.localeCompare(quarterB);
    });
  } else if (type === "year") {
    // Sort by year for yearly data
    result.sort((a, b) => a.type - b.type);
  }

  return result;
}

function getUniqueEntities(data) {
  const entities = data.map((item) => item.Entity);
  return [...new Set(entities)];
}

function getAverageCategoryEmissions(data) {
  const emissionsByCategory = {};

  // Group emissions by category
  console.log("item", data[0]);

  // Group emissions by category
  data.forEach((item) => {
    const { Category } = item;
    const emissionValue = item["EmissionValue(mtCO2e)"];

    if (!emissionsByCategory[Category]) {
      emissionsByCategory[Category] = { total: 0, count: 0 };
    }

    emissionsByCategory[Category].total += emissionValue;
    emissionsByCategory[Category].count += 1;
  });

  // Calculate averages
  const averages = Object.keys(emissionsByCategory).map((category) => {
    const { total, count } = emissionsByCategory[category];
    return {
      Category: category,
      AverageEmission: parseInt(total / count),
    };
  });

  return averages;
}

module.exports = {
  scopeBasedData,
  getTotalEmissions,
  getCategoryBasedEmissions,
  emissionsOverTime,
  getUniqueEntities,
  getAverageCategoryEmissions,
};
