const emissionsData = [
  // Coal and Coke
  {
    fuelType: "Anthracite Coal",
    category: "Coal and Coke",
    heatContent: 25.09, // mmBtu per short ton
    co2Factor: 103.69, // kg CO2 per mmBtu
    ch4Factor: 0.275, // g CH4 per mmBtu (275 / 1000)
    n2oFactor: 0.4768, // g N2O per mmBtu (476.8 / 1000)
    co2FactorShortTon: 2602, // kg CO2 per short ton
    ch4FactorShortTon: 6.9, // g CH4 per short ton (6900 / 1000)
    n2oFactorShortTon: 11.92, // g N2O per short ton (11920 / 1000)
  },

  {
    fuelType: "Bituminous Coal",
    category: "Coal and Coke",
    heatContent: 24.93, // mmBtu per short ton
    co2Factor: 93.28, // kg CO2 per mmBtu
    ch4Factor: 0.275, // g CH4 per mmBtu (11 * 25 / 1000)
    n2oFactor: 0.4768, // g N2O per mmBtu (1.6 * 298 / 1000)
    co2FactorShortTon: 2325, // kg CO2 per short ton
    ch4FactorShortTon: 6.85, // g CH4 per short ton (274 * 25 / 1000)
    n2oFactorShortTon: 11.92, // g N2O per short ton (40 * 298 / 1000)
  },

  {
    fuelType: "Sub-bituminous Coal",
    category: "Coal and Coke",
    heatContent: 17.25, // mmBtu per short ton
    co2Factor: 97.17, // kg CO2 per mmBtu
    ch4Factor: 0.275, // g CH4 per mmBtu (11 * 25 / 1000)
    n2oFactor: 0.4768, // g N2O per mmBtu (1.6 * 298 / 1000)
    co2FactorShortTon: 1676, // kg CO2 per short ton
    ch4FactorShortTon: 4.75, // g CH4 per short ton (190 * 25 / 1000)
    n2oFactorShortTon: 8.36, // g N2O per short ton (28 * 298 / 1000)
  },
  {
    fuelType: "Sub-bituminous Coal",
    category: "Coal and Coke",
    heatContent: 17.25, // mmBtu per short ton
    co2Factor: 97.17, // kg CO2 per mmBtu
    ch4Factor: 0.275, // g CH4 per mmBtu (11 * 25 / 1000)
    n2oFactor: 0.4768, // g N2O per mmBtu (1.6 * 298 / 1000)
    co2FactorShortTon: 1676, // kg CO2 per short ton
    ch4FactorShortTon: 4.75, // g CH4 per short ton (190 * 25 / 1000)
    n2oFactorShortTon: 8.36, // g N2O per short ton (28 * 298 / 1000)
  },
  {
    fuelType: "Mixed (Commercial Sector)",
    category: "Coal and Coke",
    heatContent: 21.39, // mmBtu per short ton
    co2Factor: 94.27, // kg CO2 per mmBtu
    ch4Factor: 0.275, // g CH4 per mmBtu (11 * 25 / 1000)
    n2oFactor: 0.4768, // g N2O per mmBtu (1.6 * 298 / 1000)
    co2FactorShortTon: 2016, // kg CO2 per short ton
    ch4FactorShortTon: 5.875, // g CH4 per short ton (235 * 25 / 1000)
    n2oFactorShortTon: 10.12, // g N2O per short ton (34 * 298 / 1000)
  },
  {
    fuelType: "Mixed (Electric Power Sector)",
    category: "Coal and Coke",
    heatContent: 19.73, // mmBtu per short ton
    co2Factor: 95.52, // kg CO2 per mmBtu
    ch4Factor: 0.275, // g CH4 per mmBtu (11 * 25 / 1000)
    n2oFactor: 0.4768, // g N2O per mmBtu (1.6 * 298 / 1000)
    co2FactorShortTon: 1885, // kg CO2 per short ton
    ch4FactorShortTon: 5.425, // g CH4 per short ton (217 * 25 / 1000)
    n2oFactorShortTon: 9.536, // g N2O per short ton (32 * 298 / 1000)
  },
  {
    fuelType: "Mixed (Industrial Coking)",
    category: "Coal and Coke",
    heatContent: 26.28, // mmBtu per short ton
    co2Factor: 93.9, // kg CO2 per mmBtu
    ch4Factor: 0.275, // g CH4 per mmBtu (11 * 25 / 1000)
    n2oFactor: 0.4768, // g N2O per mmBtu (1.6 * 298 / 1000)
    co2FactorShortTon: 2468, // kg CO2 per short ton
    ch4FactorShortTon: 7.225, // g CH4 per short ton (289 * 25 / 1000)
    n2oFactorShortTon: 12.536, // g N2O per short ton (42 * 298 / 1000)
  },
  {
    fuelType: "Mixed (Industrial Sector)",
    category: "Coal and Coke",
    heatContent: 22.35, // mmBtu per short ton
    co2Factor: 94.67, // kg CO2 per mmBtu
    ch4Factor: 0.275, // g CH4 per mmBtu (11 * 25 / 1000)
    n2oFactor: 0.4768, // g N2O per mmBtu (1.6 * 298 / 1000)
    co2FactorShortTon: 2116, // kg CO2 per short ton
    ch4FactorShortTon: 6.15, // g CH4 per short ton (246 * 25 / 1000)
    n2oFactorShortTon: 10.848, // g N2O per short ton (36 * 298 / 1000)
  },
  {
    fuelType: "Coal Coke",
    category: "Coal and Coke",
    heatContent: 24.8, // mmBtu per short ton
    co2Factor: 113.67, // kg CO2 per mmBtu
    ch4Factor: 0.275, // g CH4 per mmBtu (11 * 25 / 1000)
    n2oFactor: 0.4768, // g N2O per mmBtu (1.6 * 298 / 1000)
    co2FactorShortTon: 2819, // kg CO2 per short ton
    ch4FactorShortTon: 6.825, // g CH4 per short ton (273 * 25 / 1000)
    n2oFactorShortTon: 11.952, // g N2O per short ton (40 * 298 / 1000)
  },
  {
    fuelType: "Municipal Solid Waste",
    category: "Waste",
    heatContent: 9.95, // mmBtu per short ton
    co2Factor: 90.7, // kg CO2 per mmBtu
    ch4Factor: 0.8, // g CH4 per mmBtu (32 * 25 / 1000)
    n2oFactor: 1.2516, // g N2O per mmBtu (4.2 * 298 / 1000)
    co2FactorShortTon: 902, // kg CO2 per short ton
    ch4FactorShortTon: 8.0, // g CH4 per short ton (318 * 25 / 1000)
    n2oFactorShortTon: 12.528, // g N2O per short ton (42 * 298 / 1000)
  },
  {
    fuelType: "Petroleum Coke (Solid)",
    category: "Coke",
    heatContent: 30.0, // mmBtu per short ton
    co2Factor: 102.41, // kg CO2 per mmBtu
    ch4Factor: 0.8, // g CH4 per mmBtu (32 * 25 / 1000)
    n2oFactor: 1.2516, // g N2O per mmBtu (4.2 * 298 / 1000)
    co2FactorShortTon: 3072, // kg CO2 per short ton
    ch4FactorShortTon: 9.6, // g CH4 per short ton (960 * 25 / 1000)
    n2oFactorShortTon: 12.6, // g N2O per short ton (126 * 298 / 1000)
  },
  {
    fuelType: "Plastics",
    category: "Waste",
    heatContent: 38.0, // mmBtu per short ton
    co2Factor: 75.0, // kg CO2 per mmBtu
    ch4Factor: 0.8, // g CH4 per mmBtu (32 * 25 / 1000)
    n2oFactor: 1.2516, // g N2O per mmBtu (4.2 * 298 / 1000)
    co2FactorShortTon: 2850, // kg CO2 per short ton
    ch4FactorShortTon: 12.0, // g CH4 per short ton (1,216 * 25 / 1000)
    n2oFactorShortTon: 15.6, // g N2O per short ton (160 * 298 / 1000)
  },
  {
    fuelType: "Tires",
    category: "Waste",
    heatContent: 28.0, // mmBtu per short ton
    co2Factor: 85.97, // kg CO2 per mmBtu
    ch4Factor: 0.8, // g CH4 per mmBtu (32 * 25 / 1000)
    n2oFactor: 1.2516, // g N2O per mmBtu (4.2 * 298 / 1000)
    co2FactorShortTon: 2407, // kg CO2 per short ton
    ch4FactorShortTon: 7.4, // g CH4 per short ton (896 * 25 / 1000)
    n2oFactorShortTon: 11.8, // g N2O per short ton (118 * 298 / 1000)
  },
  {
    fuelType: "Agricultural Byproducts",
    category: "Waste",
    heatContent: 8.25, // mmBtu per short ton
    co2Factor: 118.17, // kg CO2 per mmBtu
    ch4Factor: 0.8, // g CH4 per mmBtu (32 * 25 / 1000)
    n2oFactor: 1.2516, // g N2O per mmBtu (4.2 * 298 / 1000)
    co2FactorShortTon: 975, // kg CO2 per short ton
    ch4FactorShortTon: 6.6, // g CH4 per short ton (264 * 25 / 1000)
    n2oFactorShortTon: 10.45, // g N2O per short ton (35 * 298 / 1000)
  },
  {
    fuelType: "Peat",
    category: "Solid Fuels",
    heatContent: 8.0, // mmBtu per short ton
    co2Factor: 111.84, // kg CO2 per mmBtu
    ch4Factor: 0.8, // g CH4 per mmBtu (32 * 25 / 1000)
    n2oFactor: 1.2516, // g N2O per mmBtu (4.2 * 298 / 1000)
    co2FactorShortTon: 895, // kg CO2 per short ton
    ch4FactorShortTon: 6.4, // g CH4 per short ton (256 * 25 / 1000)
    n2oFactorShortTon: 10.452, // g N2O per short ton (34 * 298 / 1000)
  },
  {
    fuelType: "Solid Byproducts",
    category: "Waste",
    heatContent: 10.39, // mmBtu per short ton
    co2Factor: 105.51, // kg CO2 per mmBtu
    ch4Factor: 0.8, // g CH4 per mmBtu (32 * 25 / 1000)
    n2oFactor: 1.2516, // g N2O per mmBtu (4.2 * 298 / 1000)
    co2FactorShortTon: 1096, // kg CO2 per short ton
    ch4FactorShortTon: 8.3, // g CH4 per short ton (332 * 25 / 1000)
    n2oFactorShortTon: 13.152, // g N2O per short ton (44 * 298 / 1000)
  },
  {
    fuelType: "Wood and Wood Residuals",
    category: "Wood",
    heatContent: 17.48, // mmBtu per short ton
    co2Factor: 93.8, // kg CO2 per mmBtu
    ch4Factor: 0.18, // g CH4 per mmBtu (7.2 * 25 / 1000)
    n2oFactor: 1.0728, // g N2O per mmBtu (3.6 * 298 / 1000)
    co2FactorShortTon: 1640, // kg CO2 per short ton
    ch4FactorShortTon: 3.15, // g CH4 per short ton (126 * 25 / 1000)
    n2oFactorShortTon: 18.9, // g N2O per short ton (63 * 298 / 1000)
  },
  {
    fuelType: "Natural Gas",
    category: "Gas",
    heatContent: 0.001026, // mmBtu per standard cubic foot
    co2Factor: 53.06, // kg CO2 per mmBtu
    ch4Factor: 0.025, // g CH4 per mmBtu (1.0 * 25 / 1000)
    n2oFactor: 0.02988, // g N2O per mmBtu (0.10 * 298 / 1000)
    co2Scf: 0.05444, // kg CO2 per standard cubic foot
    ch4Scf: 0.00103, // g CH4 per standard cubic foot (0.00103 * 25 / 1000)
    n2oScf: 0.0001, // g N2O per standard cubic foot (0.00010 * 298 / 1000)
  },
  {
    fuelType: "Blast Furnace Gas",
    category: "Gas",
    heatContent: 0.000092, // mmBtu per standard cubic foot
    co2Factor: 274.32, // kg CO2 per mmBtu
    ch4Factor: 0.55, // g CH4 per mmBtu (0.022 * 25 / 1000)
    n2oFactor: 0.02988, // g N2O per mmBtu (0.10 * 298 / 1000)
    co2Scf: 0.02524, // kg CO2 per standard cubic foot
    ch4Scf: 0.000002, // g CH4 per standard cubic foot (0.000002 * 25 / 1000)
    n2oScf: 0.000009, // g N2O per standard cubic foot (0.000009 * 298 / 1000)
  },
  {
    fuelType: "Coke Oven Gas",
    category: "Gas",
    heatContent: 0.000599, // mmBtu per standard cubic foot
    co2Factor: 46.85, // kg CO2 per mmBtu
    ch4Factor: 0.012, // g CH4 per mmBtu (0.48 * 25 / 1000)
    n2oFactor: 0.02988, // g N2O per mmBtu (0.10 * 298 / 1000)
    co2Scf: 0.02806, // kg CO2 per standard cubic foot
    ch4Scf: 0.000288, // g CH4 per standard cubic foot (0.000288 * 25 / 1000)
    n2oScf: 0.00006, // g N2O per standard cubic foot (0.000060 * 298 / 1000)
  },
  {
    fuelType: "Fuel Gas",
    category: "Gas",
    heatContent: 0.001388, // mmBtu per standard cubic foot
    co2Factor: 59.0, // kg CO2 per mmBtu
    ch4Factor: 0.075, // g CH4 per mmBtu (3.0 * 25 / 1000)
    n2oFactor: 0.17988, // g N2O per mmBtu (0.60 * 298 / 1000)
    co2Scf: 0.08189, // kg CO2 per standard cubic foot
    ch4Scf: 0.004164, // g CH4 per standard cubic foot (0.004164 * 25 / 1000)
    n2oScf: 0.000833, // g N2O per standard cubic foot (0.000833 * 298 / 1000)
  },
  {
    fuelType: "Propane Gas",
    category: "Gas",
    heatContent: 0.002516, // mmBtu per standard cubic foot
    co2Factor: 61.46, // kg CO2 per mmBtu
    ch4Factor: 0.075, // g CH4 per mmBtu (3.0 * 25 / 1000)
    n2oFactor: 0.17988, // g N2O per mmBtu (0.60 * 298 / 1000)
    co2Scf: 0.15463, // kg CO2 per standard cubic foot
    ch4Scf: 0.007548, // g CH4 per standard cubic foot (0.007548 * 25 / 1000)
    n2oScf: 0.00151, // g N2O per standard cubic foot (0.001510 * 298 / 1000)
  },
  {
    fuelType: "Landfill Gas",
    category: "Gas",
    heatContent: 0.000485, // mmBtu per standard cubic foot
    co2Factor: 52.07, // kg CO2 per mmBtu
    ch4Factor: 0.08, // g CH4 per mmBtu (3.2 * 25 / 1000)
    n2oFactor: 0.18756, // g N2O per mmBtu (0.63 * 298 / 1000)
    co2Scf: 0.025254, // kg CO2 per standard cubic foot
    ch4Scf: 0.001552, // g CH4 per standard cubic foot (0.001552 * 25 / 1000)
    n2oScf: 0.000306, // g N2O per standard cubic foot (0.000306 * 298 / 1000)
  },
  {
    fuelType: "Other Biomass Gases",
    category: "Biomass",
    heatContent: 0.000655, // mmBtu per standard cubic foot
    co2Factor: 52.07, // kg CO2 per mmBtu
    ch4Factor: 0.08, // g CH4 per mmBtu (3.2 * 25 / 1000)
    n2oFactor: 0.18756, // g N2O per mmBtu (0.63 * 298 / 1000)
    co2Scf: 0.034106, // kg CO2 per standard cubic foot
    ch4Scf: 0.002096, // g CH4 per standard cubic foot (0.002096 * 25 / 1000)
    n2oScf: 0.000413, // g N2O per standard cubic foot (0.000413 * 298 / 1000)
  },
  {
    fuelType: "Asphalt and Road Oil",
    category: "Oil",
    heatContent: 0.158,
    co2Factor: 75.36,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.01191,
    ch4pg: 0.00188,
    n2opg: 0.00037,
  },
  {
    fuelType: "Aviation Gasoline",
    category: "Gasoline",
    heatContent: 0.12,
    co2Factor: 69.25,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.00831,
    ch4pg: 0.0018,
    n2opg: 0.00036,
  },
  {
    fuelType: "Butane",
    category: "Gas",
    heatContent: 0.103,
    co2Factor: 64.77,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.00667,
    ch4pg: 0.00158,
    n2opg: 0.00032,
  },
  {
    fuelType: "Butylene",
    category: "Gas",
    heatContent: 0.105,
    co2Factor: 68.72,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.00722,
    ch4pg: 0.0016,
    n2opg: 0.00033,
  },
  {
    fuelType: "Crude Oil",
    category: "Oil",
    heatContent: 0.138,
    co2Factor: 74.54,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.01029,
    ch4pg: 0.00176,
    n2opg: 0.00035,
  },
  {
    fuelType: "Distillate Fuel Oil No. 1",
    category: "Oil",
    heatContent: 0.139,
    co2Factor: 73.25,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.01018,
    ch4pg: 0.00176,
    n2opg: 0.00035,
  },
  {
    fuelType: "Distillate Fuel Oil No. 2",
    category: "Oil",
    heatContent: 0.138,
    co2Factor: 73.96,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.01021,
    ch4pg: 0.00176,
    n2opg: 0.00035,
  },
  {
    fuelType: "Distillate Fuel Oil No. 4",
    category: "Oil",
    heatContent: 0.146,
    co2Factor: 75.04,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.01096,
    ch4pg: 0.00183,
    n2opg: 0.00036,
  },
  {
    fuelType: "Ethane",
    category: "Gas",
    heatContent: 0.068,
    co2Factor: 59.6,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.00405,
    ch4pg: 0.00113,
    n2opg: 0.00024,
  },
  {
    fuelType: "Ethylene",
    category: "Gas",
    heatContent: 0.058,
    co2Factor: 65.96,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.00383,
    ch4pg: 0.0011,
    n2opg: 0.00021,
  },
  {
    fuelType: "Heavy Gas Oils",
    category: "Oil",
    heatContent: 0.148,
    co2Factor: 74.92,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.01109,
    ch4pg: 0.00171,
    n2opg: 0.00035,
  },
  {
    fuelType: "Isobutane",
    category: "Gas",
    heatContent: 0.099,
    co2Factor: 64.94,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.00643,
    ch4pg: 0.00152,
    n2opg: 0.00032,
  },
  {
    fuelType: "Isobutylene",
    category: "Gas",
    heatContent: 0.103,
    co2Factor: 68.86,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.00709,
    ch4pg: 0.0016,
    n2opg: 0.00033,
  },
  {
    fuelType: "Kerosene",
    category: "Fuel",
    heatContent: 0.135,
    co2Factor: 75.2,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.01015,
    ch4pg: 0.00176,
    n2opg: 0.00035,
  },
  {
    fuelType: "Kerosene-Type Jet Fuel",
    category: "Fuel",
    heatContent: 0.135,
    co2Factor: 72.22,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.00975,
    ch4pg: 0.00169,
    n2opg: 0.00034,
  },
  {
    fuelType: "Liquefied Petroleum Gases (LPG)",
    category: "Gas",
    heatContent: 0.092,
    co2Factor: 61.71,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.00568,
    ch4pg: 0.00123,
    n2opg: 0.00028,
  },
  {
    fuelType: "Lubricants",
    category: "Oil",
    heatContent: 0.144,
    co2Factor: 74.27,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.01069,
    ch4pg: 0.00172,
    n2opg: 0.00035,
  },
  {
    fuelType: "Motor Gasoline",
    category: "Gasoline",
    heatContent: 0.125,
    co2Factor: 70.22,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.00878,
    ch4pg: 0.00154,
    n2opg: 0.00032,
  },
  {
    fuelType: "Naphtha (<401 deg F)",
    category: "Fuel",
    heatContent: 0.125,
    co2Factor: 68.02,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.0085,
    ch4pg: 0.00153,
    n2opg: 0.00032,
  },
  {
    fuelType: "Natural Gasoline",
    category: "Gasoline",
    heatContent: 0.11,
    co2Factor: 66.88,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.00736,
    ch4pg: 0.00138,
    n2opg: 0.0003,
  },
  {
    fuelType: "Other Oil (>401 deg F)",
    category: "Oil",
    heatContent: 0.139,
    co2Factor: 76.22,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.01059,
    ch4pg: 0.00177,
    n2opg: 0.00035,
  },
  {
    fuelType: "Pentanes Plus",
    category: "Oil",
    heatContent: 0.11,
    co2Factor: 70.02,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.0077,
    ch4pg: 0.00138,
    n2opg: 0.00032,
  },
  {
    fuelType: "Petrochemical Feedstocks",
    category: "Petrochemical",
    heatContent: 0.125,
    co2Factor: 71.02,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.00888,
    ch4pg: 0.00151,
    n2opg: 0.00032,
  },
  {
    fuelType: "Petroleum Coke",
    category: "Coke",
    heatContent: 0.143,
    co2Factor: 102.41,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.01464,
    ch4pg: 0.002,
    n2opg: 0.00043,
  },
  {
    fuelType: "Propane",
    category: "Gas",
    heatContent: 0.091,
    co2Factor: 62.87,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.00572,
    ch4pg: 0.00123,
    n2opg: 0.00026,
  },
  {
    fuelType: "Propylene",
    category: "Gas",
    heatContent: 0.091,
    co2Factor: 67.77,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.00617,
    ch4pg: 0.00129,
    n2opg: 0.00029,
  },
  {
    fuelType: "Residual Fuel Oil No. 5",
    category: "Oil",
    heatContent: 0.14,
    co2Factor: 72.93,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.01021,
    ch4pg: 0.00152,
    n2opg: 0.00032,
  },
  {
    fuelType: "Residual Fuel Oil No. 6",
    category: "Oil",
    heatContent: 0.15,
    co2Factor: 75.1,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.01127,
    ch4pg: 0.00164,
    n2opg: 0.00036,
  },
  {
    fuelType: "Special Naphtha",
    category: "Fuel",
    heatContent: 0.125,
    co2Factor: 72.34,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.00904,
    ch4pg: 0.00152,
    n2opg: 0.00032,
  },
  {
    fuelType: "Unfinished Oils",
    category: "Oil",
    heatContent: 0.139,
    co2Factor: 74.54,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.01036,
    ch4pg: 0.00176,
    n2opg: 0.00035,
  },
  {
    fuelType: "Used Oil",
    category: "Oil",
    heatContent: 0.138,
    co2Factor: 74.0,
    ch4Factor: 0.075,
    n2oFactor: 0.178824,
    co2pg: 0.01021,
    ch4pg: 0.00175,
    n2opg: 0.00035,
  },
  {
    fuelType: "Biodiesel (100%)",
    category: "Biomass",
    heatContent: 0.128, // mmBtu per gallon
    co2Factor: 73.84, // kg CO2 per mmBtu
    ch4Factor: 0.11, // g CH4 per mmBtu (0.11 * 25 / 1000)
    n2oFactor: 0.246528, // g N2O per mmBtu (0.11 * 298 / 1000)
    co2pg: 0.009456, // kg CO2 per gallon
    ch4pg: 0.00275, // g CH4 per gallon (0.110 * 25 / 1000)
    n2opg: 0.000735, // g N2O per gallon (0.110 * 298 / 1000)
  },
  {
    fuelType: "Ethanol (100%)",
    category: "Biomass",
    heatContent: 0.084, // mmBtu per gallon
    co2Factor: 68.44, // kg CO2 per mmBtu
    ch4Factor: 0.11, // g CH4 per mmBtu (0.11 * 25 / 1000)
    n2oFactor: 0.246528, // g N2O per mmBtu (0.11 * 298 / 1000)
    co2pg: 0.005742, // kg CO2 per gallon
    ch4pg: 0.00275, // g CH4 per gallon (0.110 * 25 / 1000)
    n2opg: 0.000735, // g N2O per gallon (0.110 * 298 / 1000)
  },
  {
    fuelType: "Rendered Animal Fat",
    category: "Biomass",
    heatContent: 0.125, // mmBtu per gallon
    co2Factor: 71.06, // kg CO2 per mmBtu
    ch4Factor: 0.11, // g CH4 per mmBtu (0.11 * 25 / 1000)
    n2oFactor: 0.246528, // g N2O per mmBtu (0.11 * 298 / 1000)
    co2pg: 0.008883, // kg CO2 per gallon
    ch4pg: 0.00275, // g CH4 per gallon (0.110 * 25 / 1000)
    n2opg: 0.000735, // g N2O per gallon (0.110 * 298 / 1000)
  },
  {
    fuelType: "Vegetable Oil",
    category: "Biomass",
    heatContent: 0.12, // mmBtu per gallon
    co2Factor: 81.55, // kg CO2 per mmBtu
    ch4Factor: 0.11, // g CH4 per mmBtu (0.11 * 25 / 1000)
    n2oFactor: 0.246528, // g N2O per mmBtu (0.11 * 298 / 1000)
    co2pg: 0.009786, // kg CO2 per gallon
    ch4pg: 0.00275, // g CH4 per gallon (0.110 * 25 / 1000)
    n2opg: 0.000735, // g N2O per gallon (0.110 * 298 / 1000)
  },

  // //   -------------------------------------

  // {
  //   fuelType: "Lignite Coal",
  //   category: "Coal and Coke",
  //   heatContent: 14.21,
  //   co2Factor: 97.72,
  //   ch4Factor: 275,
  //   n2oFactor: 476.8,
  //   co2FactorShortTon: 1389,
  //   ch4FactorShortTon: 156,
  //   n2oFactorShortTon: 23,
  // },
  // {
  //   fuelType: "Mixed (Commercial Sector)",
  //   category: "Coal and Coke",
  //   heatContent: 21.39,
  //   co2Factor: 94.27,
  //   ch4Factor: 275,
  //   n2oFactor: 476.8,
  //   co2FactorShortTon: 2016,
  //   ch4FactorShortTon: 235,
  //   n2oFactorShortTon: 34,
  // },
  // {
  //   fuelType: "Mixed (Electric Power Sector)",
  //   category: "Coal and Coke",
  //   heatContent: 19.73,
  //   co2Factor: 95.52,
  //   ch4Factor: 275,
  //   n2oFactor: 476.8,
  //   co2FactorShortTon: 1885,
  //   ch4FactorShortTon: 217,
  //   n2oFactorShortTon: 32,
  // },
  // {
  //     fuelType: "Mixed (Industrial Cooking)",
  //     category: "Coal and Coke",
  //     heatContent: 26.28,
  //     co2Factor: 93.90,
  //     ch4Factor: 275,
  //     n2oFactor: 476.8,
  //     co2FactorShortTon: 1885,
  //     ch4FactorShortTon: 217,
  //     n2oFactorShortTon: 32,
  //   },
  //   {
  //     fuelType: "Mixed (Industrial Sector)",
  //     category: "Coal and Coke",
  //     heatContent: 19.73,
  //     co2Factor: 95.52,
  //     ch4Factor: 275,
  //     n2oFactor: 476.8,
  //     co2FactorShortTon: 1885,
  //     ch4FactorShortTon: 217,
  //     n2oFactorShortTon: 32,
  //   },
  // {
  //   fuelType: "Municipal Solid Waste",
  //   category: "Other Fuels - Solid",
  //   heatContent: 9.95,
  //   co2Factor: 90.7,
  //   ch4Factor: 32,
  //   n2oFactor: 4.2,
  //   co2FactorShortTon: 902,
  //   ch4FactorShortTon: 318,
  //   n2oFactorShortTon: 42,
  // },
  // {
  //   fuelType: "Petroleum Coke (Solid)",
  //   category: "Other Fuels - Solid",
  //   heatContent: 30.0,
  //   co2Factor: 102.41,
  //   ch4Factor: 32,
  //   n2oFactor: 4.2,
  //   co2FactorShortTon: 3072,
  //   ch4FactorShortTon: 960,
  //   n2oFactorShortTon: 126,
  // },
  // // Biomass Fuels - Solid
  // {
  //   fuelType: "Wood and Wood Residuals",
  //   category: "Biomass Fuels - Solid",
  //   heatContent: 17.48,
  //   co2Factor: 93.8,
  //   ch4Factor: 7.2,
  //   n2oFactor: 3.6,
  //   co2FactorShortTon: 1640,
  //   ch4FactorShortTon: 126,
  //   n2oFactorShortTon: 63,
  // },
  // {
  //   fuelType: "Agricultural Byproducts",
  //   category: "Biomass Fuels - Solid",
  //   heatContent: 8.25,
  //   co2Factor: 118.17,
  //   ch4Factor: 32,
  //   n2oFactor: 4.2,
  //   co2FactorShortTon: 975,
  //   ch4FactorShortTon: 264,
  //   n2oFactorShortTon: 35,
  // },
  // // Natural Gas
  // {
  //   fuelType: "Natural Gas",
  //   category: "Natural Gas",
  //   heatContent: 0.001026, // mmBtu per scf
  //   co2Factor: 53.06,
  //   ch4Factor: 1.0,
  //   n2oFactor: 0.1,
  //   co2FactorShortTon: 0.05444,
  //   ch4FactorShortTon: 0.00103,
  //   n2oFactorShortTon: 0.0001,
  // },
  // // Other Fuels - Gaseous
  // {
  //   fuelType: "Coke Oven Gas",
  //   category: "Other Fuels - Gaseous",
  //   heatContent: 0.000599,
  //   co2Factor: 46.85,
  //   ch4Factor: 0.48,
  //   n2oFactor: 0.1,
  //   co2FactorShortTon: 0.02806,
  //   ch4FactorShortTon: 0.000288,
  //   n2oFactorShortTon: 0.00006,
  // },
  // {
  //   fuelType: "Blast Furnace Gas",
  //   category: "Other Fuels - Gaseous",
  //   heatContent: 0.000092,
  //   co2Factor: 274.32,
  //   ch4Factor: 0.022,
  //   n2oFactor: 0.1,
  //   co2FactorShortTon: 0.02524,
  //   ch4FactorShortTon: 0.000002,
  //   n2oFactorShortTon: 0.000009,
  // },
  // // Biomass Fuels - Gaseous
  // {
  //   fuelType: "Landfill Gas",
  //   category: "Biomass Fuels - Gaseous",
  //   heatContent: 0.000485,
  //   co2Factor: 52.07,
  //   ch4Factor: 3.2,
  //   n2oFactor: 0.63,
  //   co2FactorShortTon: 0.025254,
  //   ch4FactorShortTon: 0.001552,
  //   n2oFactorShortTon: 0.000306,
  // },
  // {
  //   fuelType: "Other Biomass Gases",
  //   category: "Biomass Fuels - Gaseous",
  //   heatContent: 0.000655,
  //   co2Factor: 52.07,
  //   ch4Factor: 3.2,
  //   n2oFactor: 0.63,
  //   co2FactorShortTon: 0.034106,
  //   ch4FactorShortTon: 0.002096,
  //   n2oFactorShortTon: 0.000413,
  // },
];

module.exports = { emissionsData };
