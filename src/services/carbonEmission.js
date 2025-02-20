const MONTHS = require("../constants/index");

function getTotalEmissions(data) {
  // Sort the data by Year and Month to ensure the order is correct
  const sortedData = [...data].sort(
    (a, b) =>
      a.Year - b.Year || MONTHS.indexOf(a.Month) - MONTHS.indexOf(b.Month)
  );

  let cumulativeEmissions = 0;
  const yearlyEmissions = {};

  // Loop through sorted data and accumulate emissions for each year
  sortedData.forEach((record) => {
    const year = record.Year;

    // Initialize the yearly emissions object if not already initialized
    if (!yearlyEmissions[year]) {
      yearlyEmissions[year] = {
        totalEmissions: 0, // Total emissions for that year
        cumulativeEmissions: 0, // Cumulative emissions up to this year
      };
    }

    // Add the current record's emission value to that year's total
    yearlyEmissions[year].totalEmissions += record["EmissionValue(mtCO2e)"];

    // Add to the cumulative emissions up to this year
    cumulativeEmissions += record["EmissionValue(mtCO2e)"];
    yearlyEmissions[year].cumulativeEmissions = cumulativeEmissions;
  });

  // Convert the yearly emissions object into an array and sort it by year
  const result = Object.keys(yearlyEmissions)
    .map((year) => ({
      Year: year,
      ...yearlyEmissions[year],
    }))
    .sort((a, b) => a.Year - b.Year);

  // Get the min and max year
  const minYear = Math.min(...result.map((item) => item.Year));
  const maxYear = Math.max(...result.map((item) => item.Year));
  const totalEmission = sortedData.reduce((acc, record) => {
    // Add the current emission value to the total
    acc += record["EmissionValue(mtCO2e)"];

    return acc;
  }, 0);

  console.log("total emissions", totalEmission);

  return {
    totalEmissions: !isNaN(totalEmission)
      ? new Intl.NumberFormat().format(totalEmission)
      : 0, // Initialize total emissions
    minYear, // Initialize min year as Infinity
    maxYear, // Initialize max year as -Infinity
    emissions: result, // Collect all emissions
  };
}

function getAnnualEmissions(data) {
  const currentMonth = new Date().getMonth() === 0 ? 11 : new Date().getMonth();
  const currentYear =
    new Date().getMonth() === 0
      ? new Date().getFullYear() - 1
      : new Date().getFullYear();
  const previousYear =
    new Date().getMonth() === 0
      ? new Date().getFullYear() - 2
      : new Date().getFullYear() - 1;

  // Filter data for the current year up to the current month
  let currentYearData = data
    .filter(
      (item) =>
        item.Year < currentYear ||
        (item?.Year === currentYear &&
          MONTHS.indexOf(item?.Month) <= currentMonth)
    )
    .sort(
      (a, b) =>
        a.Year - b.Year || MONTHS.indexOf(a.Month) - MONTHS.indexOf(b.Month)
    );

  // Filter data for the previous year
  console.log("data length", data);

  const previousYearData = data.filter((item) => item.Year === previousYear);

  console.log("previousYearData ", previousYearData);
  // Calculate total emissions for the current year

  const currentYearEmissions = parseFloat(
    currentYearData
      .filter((item) => item.Year === currentYear)
      .reduce((sum, item) => {
        return sum + item["EmissionValue(mtCO2e)"];
      }, 0)
  );

  // Calculate total emissions for the previous year
  const previousYearEmissions = parseFloat(
    previousYearData.reduce((sum, item) => {
      return sum + item["EmissionValue(mtCO2e)"];
    }, 0)
  );

  // Calculate percentage change if previous year emissions are available
  let percentageChange = 0;
  if (previousYearEmissions !== 0) {
    percentageChange =
      !isNaN(currentYearEmissions) &&
      !isNaN(previousYearEmissions) &&
      previousYearEmissions !== 0
        ? ((currentYearEmissions - previousYearEmissions) /
            previousYearEmissions) *
          100
        : 0;
  } else if (previousYearEmissions === 0 && currentYearEmissions > 0) {
    percentageChange = Infinity; // If previous year emissions are zero and current year emissions are greater than zero
  }

  // Return the result with formatted percentage change
  currentYearData = currentYearData
    ?.reduce((acc, { Year, "EmissionValue(mtCO2e)": EmissionValue }) => {
      // Generate a unique key for each quarter
      // const key = `${Quarter}-${Year}`;

      // Check if the quarter already exists in the accumulator array
      let existingQuarter = acc.find((item) => item.year === Year);

      // If the quarter doesn't exist, initialize it
      if (!existingQuarter) {
        existingQuarter = {
          totalEmission: 0,
          year: Year,
        };
        acc.push(existingQuarter);
      }

      // Add the emission value to the existing quarter
      existingQuarter.totalEmission += EmissionValue;

      return acc;
    }, [])
    .sort((a, b) => {
      // First sort by year
      if (a.year !== b.year) {
        return a.year - b.year;
      }
    });

  console.log("percentageChange", percentageChange);

  return {
    currentYearEmissions:
      !isNaN(currentYearEmissions) && typeof currentYearEmissions === "number"
        ? new Intl.NumberFormat().format(currentYearEmissions)
        : "0",
    currentYearData,
    previousYearEmissions:
      !isNaN(previousYearEmissions) && typeof previousYearEmissions === "number"
        ? new Intl.NumberFormat().format(previousYearEmissions)
        : "0",
    percentageChange:
      isNaN(percentageChange) || percentageChange === 0
        ? "0"
        : `${percentageChange > 0 ? "+" : ""}${parseFloat(
            percentageChange
          ).toFixed(2)}`, // Format percentage change to 2 decimal places
  };
}

// -------------current month data-----------------
function getCurrentMonthData(data) {
  const now = new Date();

  // Determine current month and year
  const currentMonthIndex = now.getMonth(); // Current month index (0 = Jan, 11 = Dec)
  const currentYear = now.getFullYear();

  // Handle previous month logic
  const previousMonthIndex =
    currentMonthIndex === 0 ? 11 : currentMonthIndex - 1; // Dec if Jan
  const previousMonthYear =
    currentMonthIndex === 0 ? currentYear - 1 : currentYear;

  // Filter data for the current and previous month
  const currentMonthName = MONTHS[currentMonthIndex];
  const previousMonthName = MONTHS[previousMonthIndex];

  // Filter emissions data
  const currentMonthEmissions = data.filter(
    (item) =>
      item.Year === currentYear &&
      MONTHS.findIndex((month) => month === item.Month.trim()) <=
        currentMonthIndex
  );

  // Calculate total emissions for the current and previous months
  const totalEmissions = currentMonthEmissions
    .filter((item) => item.Month.trim() === currentMonthName)
    .reduce((sum, item) => sum + item["EmissionValue(mtCO2e)"], 0);

  const previousMonthEmissions = data
    .filter(
      (item) =>
        item.Year === previousMonthYear &&
        item.Month.trim() === previousMonthName
    )
    .reduce((sum, item) => sum + item["EmissionValue(mtCO2e)"], 0);

  // Calculate the hike
  const hike =
    previousMonthEmissions !== 0
      ? ((totalEmissions - previousMonthEmissions) / previousMonthEmissions) *
        100
      : 0; // Avoid divide-by-zero error

  return {
    totalEmissions: new Intl.NumberFormat().format(totalEmissions),
    currentMonthEmissions,
    hike:
      hike === 0 ? "0" : `${hike > 0 ? "+" : ""}${parseFloat(hike).toFixed(2)}`,
  };
}

// ----------------Evolution----------------------------
function getQuarterlyData(data, startDate, endDate) {
  const quarterOrder = ["Q1", "Q2", "Q3", "Q4"];

  const startYear = startDate?.split("-")[0];
  const endYear = endDate?.split("-")[0];
  // console.log('startYear',startYear)
  return data
    .filter(({ Year }) => Year >= startYear && Year <= endYear) // Filter data by year range
    .reduce(
      (acc, { Year, Quarter, "EmissionValue(mtCO2e)": EmissionValue }) => {
        // Generate a unique key for each quarter
        // const key = `${Quarter}-${Year}`;

        // Check if the quarter already exists in the accumulator array
        let existingQuarter = acc.find(
          (item) => item.quarter === Quarter && item.year === Year
        );

        // If the quarter doesn't exist, initialize it
        if (!existingQuarter) {
          existingQuarter = {
            totalEmission: 0,
            year: Year,
            quarter: Quarter,
          };
          acc.push(existingQuarter);
        }

        // Add the emission value to the existing quarter
        existingQuarter.totalEmission += EmissionValue;

        return acc;
      },
      []
    )
    .sort((a, b) => {
      // First sort by year
      if (a.year !== b.year) {
        return a.year - b.year;
      }

      // Then sort by quarter

      return quarterOrder.indexOf(a.quarter) - quarterOrder.indexOf(b.quarter);
    });
}

function getMonthlyData(data, startDate, endDate) {
  // const quarterOrder = ['Q1', 'Q2', 'Q3', 'Q4'];

  const startMonthIndex = parseInt(startDate.split("-")[1]) - 1; // Assuming format is YYYY-MM
  const endMonthIndex = parseInt(endDate.split("-")[1]) - 1;

  const startYear = parseInt(startDate.split("-")[0]);
  const endYear = parseInt(endDate.split("-")[0]);
  return data
    .filter(({ Year, Month }) => {
      const monthIndex = MONTHS.findIndex(
        (item) => item?.toLowerCase() === Month?.trim().toLowerCase()
      );

      // Filter based on year and month index
      return (
        (Year > startYear ||
          (Year === startYear && monthIndex >= startMonthIndex)) &&
        (Year < endYear || (Year === endYear && monthIndex <= endMonthIndex))
      );
    })
    .reduce(
      (
        acc,
        { Year, "EmissionValue(mtCO2e)": EmissionValue, Month, ...item }
      ) => {
        // Generate a unique key for each quarter
        // const key = `${Quarter}-${Year}`;

        // Check if the quarter already exists in the accumulator array
        let existingQuarter = acc.find(
          (item) => item.key === Year + "-" + Month?.trim()
        );

        // If the quarter doesn't exist, initialize it
        if (!existingQuarter) {
          existingQuarter = {
            ...item,
            totalEmission: 0,
            year: Year,
            key: Year + "-" + Month?.trim(),
            // month:Month?.toLowerCase()
            Month: Month?.trim(),
          };
          acc.push(existingQuarter);
        }

        // Add the emission value to the existing quarter
        existingQuarter.totalEmission += EmissionValue;

        return acc;
      },
      []
    )
    .sort((a, b) => {
      // Convert months to indices for comparison
      const monthIndexA = MONTHS.findIndex(
        (item) => item.toLowerCase() === a.Month?.toLowerCase()
      );
      const monthIndexB = MONTHS.findIndex(
        (item) => item.toLowerCase() === b.Month?.toLowerCase()
      );

      // First compare by year, then by month index
      if (a?.year !== b?.year) {
        return a?.year - b?.year; // Ascending year order
      }
      return monthIndexA - monthIndexB; // Ascending month order within the same year
    });
  // Filter data by year range
  // .reduce(
  //     (
  //         acc,
  //         { Year, Quarter, 'EmissionValue(mtCO2e)': EmissionValue }
  //     ) => {
  //         // Generate a unique key for each quarter
  //         // const key = `${Quarter}-${Year}`;

  //         // Check if the quarter already exists in the accumulator array
  //         let existingQuarter = acc.find(
  //             (item) => item.quarter === Quarter && item.year === Year
  //         );

  //         // If the quarter doesn't exist, initialize it
  //         if (!existingQuarter) {
  //             existingQuarter = {
  //                 totalEmission: 0,
  //                 year: Year,
  //                 quarter: Quarter,
  //             };
  //             acc.push(existingQuarter);
  //         }

  //         // Add the emission value to the existing quarter
  //         existingQuarter.totalEmission += EmissionValue;

  //         return acc;
  //     },
  //     []
  // )
  // .sort((a, b) => {
  //     // First sort by year
  //     if (a.year !== b.year) {
  //         return a.year - b.year;
  //     }

  //     // Then sort by quarter

  //     return (
  //         quarterOrder.indexOf(a.quarter) -
  //         quarterOrder.indexOf(b.quarter)
  //     );
  // });
}

function getYearlyData(data, startDate, endDate) {
  return data
    .filter(
      ({ Year }) =>
        Year >= parseInt(startDate.split("-")[0]) &&
        Year <= parseInt(endDate.split("-")[0])
    ) // Filter data by year range
    .reduce((acc, { Year, "EmissionValue(mtCO2e)": EmissionValue }) => {
      // Generate a unique key for each quarter
      // const key = `${Quarter}-${Year}`;

      // Check if the quarter already exists in the accumulator array
      let existingQuarter = acc.find((item) => item.year === Year);

      // If the quarter doesn't exist, initialize it
      if (!existingQuarter) {
        existingQuarter = {
          totalEmission: 0,
          year: Year,
        };
        acc.push(existingQuarter);
      }

      // Add the emission value to the existing quarter
      existingQuarter.totalEmission += EmissionValue;

      return acc;
    }, [])
    .sort((a, b) => {
      // First sort by year
      if (a.year !== b.year) {
        return a.year - b.year;
      }
    });
}

// ------------BreakDown-----------------------
function getTopCategoriesWithPercentagesMonthly(data, startDate, endDate) {
  // Parse the start and end dates
  const [startYear, startMonthIndex] = startDate.split("-").map(Number);
  const [endYear, endMonthIndex] = endDate.split("-").map(Number);

  // Filter and process the data
  const filteredData = data.filter(({ Year, Month }) => {
    const monthIndex = MONTHS.findIndex(
      (item) => item.toLowerCase() === Month.toLowerCase().trim()
    );

    if (monthIndex === -1) return false; // Ignore invalid months

    // Check if the data is within the range
    return (
      (Year > startYear ||
        (Year === startYear && monthIndex >= startMonthIndex - 1)) &&
      (Year < endYear || (Year === endYear && monthIndex <= endMonthIndex - 1))
    );
  });

  // Calculate total emissions and group by category
  const categoryTotals = filteredData.reduce(
    (acc, { Category, "EmissionValue(mtCO2e)": EmissionValue }) => {
      if (!acc[Category]) {
        acc[Category] = 0;
      }
      acc[Category] += EmissionValue;
      return acc;
    },
    {}
  );

  // Calculate total emissions across all categories
  const totalEmissions = Object.values(categoryTotals).reduce(
    (sum, value) => sum + value,
    0
  );

  // Create an array of categories with percentages
  const categoriesWithPercentages = Object.entries(categoryTotals).map(
    ([category, value]) => ({
      category,
      totalEmission: value,
      percentage: ((value / totalEmissions) * 100).toFixed(2),
    })
  );

  // Sort by total emissions in descending order
  return categoriesWithPercentages.sort(
    (a, b) => b.totalEmission - a.totalEmission
  );
}

module.exports = {
  getTotalEmissions,
  getAnnualEmissions,
  getCurrentMonthData,
  getQuarterlyData,
  getMonthlyData,
  getYearlyData,
  getTopCategoriesWithPercentagesMonthly,
};
