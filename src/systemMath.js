/**
 * Phase 0 — System Mathematical Foundation
 *
 * This file will contain ALL core system math functions.
 *
 * Rules:
 * - No React
 * - No simulation loops
 * - No growth logic
 * - No feedback loops
 * - Pure math only
 *
 * Each function must be:
 * - Deterministic
 * - Stateless
 * - Easy to read
 * - Easy to test
 */

// Phase 0 math functions will be added step-by-step below.

// ---------------------------------------------------
// CORE CONSTANTS
// ---------------------------------------------------

// Platform standard percentage rate (30%)
export const PLATFORM_PERCENTAGE_RATE = 0.30;

// Default flat platform fee (monthly)
// This will be used when platform pricing model is "flat"
export const DEFAULT_FLAT_PLATFORM_FEE = 5000;

// Time helpers
export const MONTHS_IN_YEAR = 12;

// ---------------------------------------------------
// GROSS VALUE FUNCTION
// ---------------------------------------------------

/**
 * Calculates total generated value from price and transactions.
 *
 * Formula:
 * Gross Value = Unit Price × Number of Transactions
 *
 * @param {number} unitPrice
 * @param {number} transactions
 * @returns {number}
 */
export function calculateGrossValue(unitPrice, transactions) {
  return unitPrice * transactions;
}

// ---------------------------------------------------
// PLATFORM REVENUE FUNCTION
// ---------------------------------------------------

/**
 * Calculates platform revenue based on pricing model.
 *
 * Supports:
 * - Percentage model
 * - Flat model
 *
 * @param {Object} params
 * @param {"percentage"|"flat"} params.pricingModel
 * @param {number} params.grossValue
 * @param {number} [params.percentageRate]
 * @param {number} [params.flatFee]
 *
 * @returns {number}
 */
export function calculatePlatformRevenue({
  pricingModel,
  grossValue,
  percentageRate = PLATFORM_PERCENTAGE_RATE,
  flatFee = DEFAULT_FLAT_PLATFORM_FEE
}) {
  if (pricingModel === "percentage") {
    return percentageRate * grossValue;
  }

  if (pricingModel === "flat") {
    return flatFee;
  }

  return 0;
}

// ---------------------------------------------------
// DEVELOPER NET REVENUE FUNCTION
// ---------------------------------------------------

/**
 * Calculates developer revenue after platform extraction.
 *
 * Formula:
 * Developer Net Revenue = Gross Value - Platform Revenue
 *
 * @param {number} grossValue
 * @param {number} platformRevenue
 * @returns {number}
 */
export function calculateDeveloperNetRevenue(grossValue, platformRevenue) {
  return grossValue - platformRevenue;
}


// ---------------------------------------------------
// PLATFORM TAKE RATIO FUNCTION
// ---------------------------------------------------

/**
 * Calculates platform share of total generated value.
 *
 * Formula:
 * Platform Take Ratio = Platform Revenue / Gross Value
 *
 * Safe handling:
 * If Gross Value is 0 → return 0 (avoid divide-by-zero)
 *
 * @param {number} platformRevenue
 * @param {number} grossValue
 * @returns {number}
 */
export function calculatePlatformTakeRatio(platformRevenue, grossValue) {
  if (grossValue === 0) {
    return 0;
  }

  return platformRevenue / grossValue;
}

// ---------------------------------------------------
// MARGINAL EXTRACTION FUNCTIONS
// ---------------------------------------------------

/**
 * Calculates how platform revenue changes when unit price changes.
 *
 * Percentage Model:
 * d(Platform Revenue)/d(Price) = percentageRate × transactions
 *
 * Flat Model:
 * No change → 0
 *
 * @param {Object} params
 * @param {"percentage"|"flat"} params.pricingModel
 * @param {number} params.transactions
 * @param {number} [params.percentageRate]
 *
 * @returns {number}
 */
export function calculateMarginalRevenuePerPriceChange({
  pricingModel,
  transactions,
  percentageRate = PLATFORM_PERCENTAGE_RATE
}) {
  if (pricingModel === "percentage") {
    return percentageRate * transactions;
  }

  return 0;
}


/**
 * Calculates how platform revenue changes when transactions change.
 *
 * Percentage Model:
 * d(Platform Revenue)/d(Transactions) = percentageRate × unitPrice
 *
 * Flat Model:
 * No change → 0
 *
 * @param {Object} params
 * @param {"percentage"|"flat"} params.pricingModel
 * @param {number} params.unitPrice
 * @param {number} [params.percentageRate]
 *
 * @returns {number}
 */
export function calculateMarginalRevenuePerTransactionChange({
  pricingModel,
  unitPrice,
  percentageRate = PLATFORM_PERCENTAGE_RATE
}) {
  if (pricingModel === "percentage") {
    return percentageRate * unitPrice;
  }

  return 0;
}

// ---------------------------------------------------
// MULTI-MONTH ACCUMULATION FUNCTIONS
// ---------------------------------------------------

/**
 * Calculates total platform revenue accumulated over multiple months.
 *
 * Assumption:
 * Revenue per month is constant (no growth yet).
 *
 * @param {number} monthlyPlatformRevenue
 * @param {number} months
 * @returns {number}
 */
export function calculateTotalPlatformRevenueOverMonths(
  monthlyPlatformRevenue,
  months
) {
  return monthlyPlatformRevenue * months;
}


/**
 * Calculates total developer net revenue accumulated over multiple months.
 *
 * Assumption:
 * Net revenue per month is constant (no growth yet).
 *
 * @param {number} monthlyDeveloperRevenue
 * @param {number} months
 * @returns {number}
 */
export function calculateTotalDeveloperRevenueOverMonths(
  monthlyDeveloperRevenue,
  months
) {
  return monthlyDeveloperRevenue * months;
}


/**
 * Calculates total gross value accumulated over multiple months.
 *
 * Assumption:
 * Gross value per month is constant (no growth yet).
 *
 * @param {number} monthlyGrossValue
 * @param {number} months
 * @returns {number}
 */
export function calculateTotalGrossValueOverMonths(
  monthlyGrossValue,
  months
) {
  return monthlyGrossValue * months;
}

// ---------------------------------------------------
// DEVELOPER PROFIT FUNCTION
// ---------------------------------------------------

/**
 * Calculates developer profit after platform extraction and developer costs.
 *
 * Formula:
 * Developer Profit = Developer Net Revenue - Developer Monthly Cost
 *
 * @param {number} developerNetRevenue
 * @param {number} developerMonthlyCost
 * @returns {number}
 */
export function calculateDeveloperProfit(
  developerNetRevenue,
  developerMonthlyCost
) {
  return developerNetRevenue - developerMonthlyCost;
}

// ---------------------------------------------------
// BREAK-EVEN BASE MATH (STATIC ONLY)
// ---------------------------------------------------

/**
 * Calculates number of months required to recover an initial cost
 * using constant monthly profit (no growth, no simulation).
 *
 * Formula:
 * Months to Break Even = Initial Cost / Monthly Profit
 *
 * Safe handling:
 * If monthly profit <= 0 → return Infinity
 *
 * @param {number} initialCost
 * @param {number} monthlyProfit
 * @returns {number}
 */
export function calculateMonthsToBreakEven(initialCost, monthlyProfit) {
  if (monthlyProfit <= 0) {
    return Infinity;
  }

  return initialCost / monthlyProfit;
}


/**
 * Calculates total cost incurred over multiple months.
 *
 * Formula:
 * Total Cost = Monthly Cost × Months
 *
 * @param {number} monthlyCost
 * @param {number} months
 * @returns {number}
 */
export function calculateTotalCostOverMonths(monthlyCost, months) {
  return monthlyCost * months;
}

// ---------------------------------------------------
// PHASE 0 — CONSOLIDATED MATH API EXPORT
// ---------------------------------------------------

/**
 * This provides a single object containing all Phase 0 math functions.
 * This does NOT replace individual exports.
 * It is an additional grouped export for convenience in later phases.
 */

export const SystemMath = {
  calculateGrossValue,
  calculatePlatformRevenue,
  calculateDeveloperNetRevenue,
  calculatePlatformTakeRatio,
  calculateMarginalRevenuePerPriceChange,
  calculateMarginalRevenuePerTransactionChange,
  calculateTotalPlatformRevenueOverMonths,
  calculateTotalDeveloperRevenueOverMonths,
  calculateTotalGrossValueOverMonths,
  calculateDeveloperProfit,
  calculateMonthsToBreakEven,
  calculateTotalCostOverMonths
};
