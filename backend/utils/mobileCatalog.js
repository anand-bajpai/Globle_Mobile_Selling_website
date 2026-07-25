// Static reference data used by the Sell Mobile and Repair Mobile modules.
// Kept simple and in-memory to match the existing app's level of fidelity
// (no external pricing/IMEI-lookup service is wired up yet).

export const mobileBrands = [
  "Apple",
  "Samsung",
  "OnePlus",
  "Xiaomi",
  "realme",
  "vivo",
  "OPPO",
  "motorola",
  "Nothing",
  "Google",
];

export const mobileModelsByBrand = {
  Apple: ["iPhone 15 Pro Max", "iPhone 15", "iPhone 14", "iPhone 13", "iPhone 12", "iPhone SE"],
  Samsung: ["Galaxy S23 Ultra", "Galaxy S23", "Galaxy S22", "Galaxy A54", "Galaxy A34"],
  OnePlus: ["OnePlus 12", "OnePlus 11R 5G", "OnePlus 11", "OnePlus Nord 3"],
  Xiaomi: ["Xiaomi 13 Pro 5G", "Xiaomi 13", "Redmi Note 12 Pro"],
  realme: ["realme 11 Pro+ 5G", "realme 11 Pro", "realme GT Neo 5"],
  vivo: ["vivo V29", "vivo X90", "vivo Y100"],
  OPPO: ["OPPO Reno 10", "OPPO F23", "OPPO A78"],
  motorola: ["Edge 40", "Moto G84", "Moto G54"],
  Nothing: ["Phone (2)", "Phone (1)"],
  Google: ["Pixel 8 Pro", "Pixel 8", "Pixel 7a"],
};

// Base resale value (in INR) used as the starting point for an instant
// sell quote. Real prices would come from a market-data service.
export const baseResaleValueByModel = {
  "iPhone 15 Pro Max": 110000,
  "iPhone 15": 75000,
  "iPhone 14": 55000,
  "iPhone 13": 42000,
  "iPhone 12": 32000,
  "iPhone SE": 22000,
  "Galaxy S23 Ultra": 70000,
  "Galaxy S23": 48000,
  "Galaxy S22": 36000,
  "Galaxy A54": 20000,
  "Galaxy A34": 14000,
  "OnePlus 12": 45000,
  "OnePlus 11R 5G": 26000,
  "OnePlus 11": 34000,
  "OnePlus Nord 3": 18000,
  "Xiaomi 13 Pro 5G": 38000,
  "Xiaomi 13": 30000,
  "Redmi Note 12 Pro": 14000,
  "realme 11 Pro+ 5G": 17000,
  "realme 11 Pro": 14000,
  "realme GT Neo 5": 20000,
  "vivo V29": 19000,
  "vivo X90": 32000,
  "vivo Y100": 12000,
  "OPPO Reno 10": 21000,
  "OPPO F23": 15000,
  "OPPO A78": 11000,
  "Edge 40": 22000,
  "Moto G84": 13000,
  "Moto G54": 10000,
  "Phone (2)": 32000,
  "Phone (1)": 22000,
  "Pixel 8 Pro": 62000,
  "Pixel 8": 44000,
  "Pixel 7a": 24000,
};

// Multipliers applied on top of the base resale value based on the
// self-reported condition assessment.
export const conditionMultipliers = {
  screen: { flawless: 1, minorScratches: 0.93, cracked: 0.6 },
  body: { flawless: 1, minorScratches: 0.95, dented: 0.75 },
  batteryHealth: { above90: 1, between70And90: 0.92, below70: 0.8 },
  functional: { allWorking: 1, minorIssues: 0.85, majorIssues: 0.55 },
};

export const repairIssues = [
  { id: "screen", label: "Screen / Display Damage", baseCost: 3499 },
  { id: "battery", label: "Battery Replacement", baseCost: 1999 },
  { id: "charging_port", label: "Charging Port Issue", baseCost: 1299 },
  { id: "camera", label: "Camera Not Working", baseCost: 2499 },
  { id: "speaker_mic", label: "Speaker / Mic Issue", baseCost: 1199 },
  { id: "water_damage", label: "Water Damage", baseCost: 2999 },
  { id: "software", label: "Software / Boot Issue", baseCost: 799 },
  { id: "back_panel", label: "Back Panel / Body Damage", baseCost: 1499 },
];

export const timeSlots = [
  "09:00 AM - 11:00 AM",
  "11:00 AM - 01:00 PM",
  "01:00 PM - 03:00 PM",
  "03:00 PM - 05:00 PM",
  "05:00 PM - 07:00 PM",
];
