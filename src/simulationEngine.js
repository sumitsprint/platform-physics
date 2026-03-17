/**
 * Phase 1 — Deterministic Time Simulation Engine
 *
 * This file will contain ALL time-based simulation logic.
 *
 * Rules (Phase 1):
 * - Uses Phase 0 math functions
 * - No growth logic
 * - No feedback loops
 * - No survival / regime logic
 * - No UI logic
 *
 * Simulation assumptions (Phase 1):
 * - Inputs remain constant each month
 * - Only time progression exists
 */

// Phase 1 simulation functions will be added step-by-step below.


// ---------------------------------------------------
// SIMULATION INPUT PARAMETER STRUCTURE (PHASE 1)
// ---------------------------------------------------

/**
 * Phase 1 Simulation Input Shape
 *
 * All values remain CONSTANT across months in Phase 1.
 *
 * pricingModel:
 *   "percentage" | "flat"
 *
 * unitPrice:
 *   Price per unit sold
 *
 * transactionsPerMonth:
 *   Number of transactions per month (constant in Phase 1)
 *
 * percentageRate:
 *   Platform percentage cut (used if pricingModel = "percentage")
 *
 * flatFee:
 *   Platform flat monthly fee (used if pricingModel = "flat")
 *
 * developerMonthlyCost:
 *   Fixed monthly cost developer must pay to operate
 *
 * initialInvestment:
 *   Upfront cost developer invested before simulation starts
 *
 * simulationMonths:
 *   Number of months to simulate
 * 
 * 
  *
 * --- Phase 2 Growth Parameters ---
 *
 * transactionGrowthRatePerMonth:
 *   Deterministic external growth rate applied to transactions each month.
 *   Example:
 *     0.05 → 5% monthly transaction growth
 *
 * priceGrowthRatePerMonth:
 *   Deterministic external growth rate applied to price each month.
 *   Example:
 *     0.02 → 2% monthly price growth
 *
 * Phase 2 Rules:
 * - Growth is externally provided
 * - Growth is deterministic
 * - Growth does NOT depend on profit, revenue, or platform behavior
 *
 * Month Simulation Concept (Conceptual Only):
 *
 * currentMonthState = {
 *   price,
 *   transactions
 * }
 *
 * Growth functions conceptually transform:
 *
 * currentMonthState → nextMonthState
 *
 * Compatibility Rule:
 * If both growth rates = 0 → Simulation must behave exactly like Phase 1.
 *
 * *
 * *
 * --- Phase 3 Innovation Parameters ---
 *
 * baseInnovationRate:
 *   Baseline innovation capacity multiplier applied each month.
 *
 * innovationEfficiencyFactor:
 *   Converts developer profit into innovation capacity strength.
 *   Higher value → profit converts more efficiently into innovation.
 *
 * innovationDecayFactor:
 *   Optional damping factor that reduces innovation capacity over time
 *   if not sustained by profit.
 *
 * Phase 3 Rules:
 * - Innovation is influenced by developer profit
 * - Innovation influences growth modifiers (not base growth)
 * - Innovation is deterministic per month (no randomness)
 *
 * Compatibility Rule:
 * If innovation parameters are neutral / zero →
 * Simulation must behave exactly like Phase 2.
 *
 * 
 *  *
 * --- Phase 4 Stability Parameters ---
 *
 * survivalProfitThreshold:
 *   Profit level above which developer is considered in stable survival zone.
 *
 * collapseProfitThreshold:
 *   Profit level below which collapse becomes possible.
 *
 * Conceptual Boundary Rule:
 * collapseProfitThreshold < survivalProfitThreshold
 *
 * stressSensitivityFactor:
 *   Controls how strongly stress signals convert into collapse risk.
 *
 * collapseSpeedFactor:
 *   Optional factor controlling how quickly collapse risk accumulates.
 *
 * Phase 4 Conceptual Rules:
 *
 * Survival Zones:
 *   Profit < collapseProfitThreshold → Collapse Risk Zone
 *   collapseProfitThreshold ≤ Profit < survivalProfitThreshold → Stressed Survival Zone
 *   Profit ≥ survivalProfitThreshold → Stable Survival Zone
 *
 * Stress Signal Source Lock:
 * Stress must ONLY derive from:
 *   - Profit stability / volatility
 *   - Cost pressure
 *   - Innovation decay vs growth balance
 *   - Platform extraction pressure
 *
 * Collapse Risk Memory Rule:
 * Collapse risk should conceptually allow decay if stress disappears
 * (unless later model explicitly introduces irreversible collapse behavior).
 *
 * Compatibility Rule:
 * If stability parameters are neutral / disabled →
 * System must behave exactly like Phase 3.
 *
 

 */



 

// ---------------------------------------------------
// DETERMINISTIC TRANSACTION GROWTH FUNCTION (PHASE 2)
// ---------------------------------------------------

/**
 * Calculates next month's transactions using deterministic growth.
 *
 * Formula:
 * nextTransactions =
 *   currentTransactions * (1 + transactionGrowthRatePerMonth)
 *
 * Pure math only.
 * No loops.
 *
 * Conceptual Mapping:
 * currentMonthState.transactions → nextMonthState.transactions
 *
 * @param {number} currentTransactions
 * @param {number} transactionGrowthRatePerMonth
 * @returns {number}
 */
export function calculateNextMonthTransactions(
  currentTransactions,
  transactionGrowthRatePerMonth = 0
) {
  return currentTransactions * (1 + transactionGrowthRatePerMonth);
}

// ---------------------------------------------------
// DETERMINISTIC PRICE GROWTH FUNCTION (PHASE 2)
// ---------------------------------------------------

/**
 * Calculates next month's price using deterministic growth.
 *
 * Formula:
 * nextPrice =
 *   currentPrice * (1 + priceGrowthRatePerMonth)
 *
 * Pure math only.
 * No loops.
 *
 * Conceptual Mapping:
 * currentMonthState.price → nextMonthState.price
 *
 * @param {number} currentPrice
 * @param {number} priceGrowthRatePerMonth
 * @returns {number}
 */
export function calculateNextMonthPrice(
  currentPrice,
  priceGrowthRatePerMonth = 0
) {
  return currentPrice * (1 + priceGrowthRatePerMonth);
}


// ---------------------------------------------------
// INNOVATION CAPACITY CALCULATION (PHASE 3)
// ---------------------------------------------------

/**
 * Calculates innovation capacity from developer profit.
 *
 * Concept:
 * innovationCapacity =
 *   baseInnovationRate +
 *   (developerProfit * innovationEfficiencyFactor)
 *
 * Optional decay applied:
 * innovationCapacity =
 *   innovationCapacity * (1 - innovationDecayFactor)
 *
 * Pure math only.
 * No loops.
 *
 * @param {number} developerProfit
 * @param {number} baseInnovationRate
 * @param {number} innovationEfficiencyFactor
 * @param {number} innovationDecayFactor
 * @returns {number}
 */
export function calculateInnovationCapacity(
  developerProfit,
  baseInnovationRate = 0,
  innovationEfficiencyFactor = 0,
  innovationDecayFactor = 0
) {
  let innovationCapacity =
    baseInnovationRate +
    developerProfit * innovationEfficiencyFactor;

  // Apply optional decay
  innovationCapacity =
    innovationCapacity * (1 - innovationDecayFactor);

  return innovationCapacity;
}

// ---------------------------------------------------
// INNOVATION → GROWTH INFLUENCE FUNCTION (PHASE 3)
// ---------------------------------------------------

/**
 * Converts innovation capacity into a growth modifier.
 *
 * Concept:
 * innovationGrowthModifier =
 *   innovationCapacity * innovationGrowthSensitivity
 *
 * This modifier is ADDED to base deterministic growth.
 *
 * Example:
 * baseTransactionGrowth = 5%
 * innovationModifier = +2%
 * finalGrowth = 7%
 *
 * Pure math only.
 * No loops.
 *
 * @param {number} innovationCapacity
 * @param {number} innovationGrowthSensitivity
 * @returns {number}
 */
export function calculateInnovationGrowthModifier(
  innovationCapacity,
  innovationGrowthSensitivity = 0
) {
  return innovationCapacity * innovationGrowthSensitivity;
}


// ---------------------------------------------------
// DEVELOPER SURVIVAL SCORE FUNCTION (PHASE 4)
// ---------------------------------------------------

/**
 * Calculates developer survival score relative to stability thresholds.
 *
 * Conceptual Boundary Law:
 * collapseProfitThreshold < survivalProfitThreshold
 *
 * Survival Score Zones (Conceptual):
 * survivalScore < 0  → Collapse Risk Zone
 * survivalScore 0-1  → Stressed Survival Zone
 * survivalScore > 1  → Stable Survival Zone
 *
 * Pure math only.
 * No timeline logic.
 * No collapse triggering here.
 *
 * @param {number} developerProfit
 * @param {number} survivalProfitThreshold
 * @param {number} collapseProfitThreshold
 * @returns {number}
 */
export function calculateDeveloperSurvivalScore(
  developerProfit,
  survivalProfitThreshold = 0,
  collapseProfitThreshold = -1
) {

  // Safety guard (conceptual law enforcement at math level only)
  if (collapseProfitThreshold >= survivalProfitThreshold) {
    // If violated, normalize ordering without throwing system error
    collapseProfitThreshold = survivalProfitThreshold - 1;
  }

  const survivalRange =
    survivalProfitThreshold - collapseProfitThreshold;

  // Avoid divide by zero
  if (survivalRange === 0) return 0;

  return (
    (developerProfit - collapseProfitThreshold) /
    survivalRange
  );
}

// ---------------------------------------------------
// SYSTEM STRESS INDICATOR FUNCTION (PHASE 4)
// ---------------------------------------------------

/**
 * Calculates system stress index using ONLY allowed internal signals.
 *
 * Allowed Stress Sources (Locked Rule):
 * - Profit stability / volatility
 * - Cost pressure
 * - Innovation decay vs growth balance
 * - Platform extraction pressure
 *
 * Concept:
 * stressIndex =
 *   profitStressComponent +
 *   costStressComponent +
 *   innovationStressComponent +
 *   extractionStressComponent
 *
 * Pure math only.
 * No collapse logic.
 *
 * @param {number} profitVolatility
 * @param {number} costPressureRatio
 * @param {number} innovationBalanceSignal
 * @param {number} extractionPressureRatio
 * @param {number} stressSensitivityFactor
 * @returns {number}
 */
export function calculateSystemStressIndex(
  profitVolatility = 0,
  costPressureRatio = 0,
  innovationBalanceSignal = 0,
  extractionPressureRatio = 0,
  stressSensitivityFactor = 1
) {

  const baseStress =
    profitVolatility +
    costPressureRatio +
    innovationBalanceSignal +
    extractionPressureRatio;

  return baseStress * stressSensitivityFactor;
}


// ---------------------------------------------------
// COLLAPSE RISK ACCUMULATION FUNCTION (PHASE 4)
// ---------------------------------------------------

/**
 * Accumulates collapse risk across time with memory + recovery decay.
 *
 * Concept:
 * collapseRisk(t+1) =
 *   previousCollapseRisk
 *   + stressContribution
 *   - recoveryContribution
 *
 * Clarification Rule Applied:
 * Collapse risk MUST allow decay if stress disappears.
 *
 * No collapse triggering here.
 *
 * @param {number} previousCollapseRisk
 * @param {number} stressIndex
 * @param {number} collapseSpeedFactor
 * @param {number} recoveryDecayFactor
 * @returns {number}
 */
export function calculateNextCollapseRisk(
  previousCollapseRisk = 0,
  stressIndex = 0,
  collapseSpeedFactor = 1,
  recoveryDecayFactor = 0.1
) {

  const stressContribution =
    stressIndex * collapseSpeedFactor;

  const recoveryContribution =
    previousCollapseRisk * recoveryDecayFactor;

  const nextCollapseRisk =
    previousCollapseRisk +
    stressContribution -
    recoveryContribution;

  // Collapse risk cannot go negative
  return Math.max(0, nextCollapseRisk);
}


// ---------------------------------------------------
// COLLAPSE DETECTION FUNCTION (PHASE 4)
// ---------------------------------------------------

/**
 * Determines whether collapse condition has been reached.
 *
 * Concept:
 * Collapse is detected when collapseRisk crosses collapseRiskThreshold.
 *
 * This function ONLY detects collapse.
 * It does NOT modify simulation state.
 * It does NOT classify regime.
 *
 * @param {number} collapseRisk
 * @param {number} collapseRiskThreshold
 * @returns {boolean}
 */
export function detectCollapse(
  collapseRisk = 0,
  collapseRiskThreshold = 100
) {
  return collapseRisk >= collapseRiskThreshold;
}

// ---------------------------------------------------
// REGIME CLASSIFICATION FUNCTION (PHASE 4)
// ---------------------------------------------------

/**
 * Classifies system regime based on:
 * - survivalScore
 * - collapseRisk
 * - collapseRiskThreshold
 *
 * Conceptual Ordering:
 * collapseProfitThreshold < survivalProfitThreshold
 *
 * Regime Zones:
 * 1. "Collapse"
 * 2. "Pre-Collapse"
 * 3. "Stressed"
 * 4. "Stable"
 *
 * Pure classification only.
 * No state mutation.
 *
 * @param {number} survivalScore
 * @param {number} collapseRisk
 * @param {number} collapseRiskThreshold
 * @returns {string}
 */
export function classifySystemRegime(
  survivalScore = 0,
  collapseRisk = 0,
  collapseRiskThreshold = 100
) {

  // Collapse condition
  if (collapseRisk >= collapseRiskThreshold) {
    return "Collapse";
  }

  // Pre-collapse risk zone
  if (collapseRisk >= collapseRiskThreshold * 0.7) {
    return "Pre-Collapse";
  }

  // Survival-based zones
  if (survivalScore < 0) {
    return "Stressed";
  }

  if (survivalScore >= 1) {
    return "Stable";
  }

  return "Stressed";
}


// ---------------------------------------------------
// SINGLE MONTH CALCULATION FUNCTION (PHASE 1)
// ---------------------------------------------------

import {
  calculateGrossValue,
  calculatePlatformRevenue,
  calculateDeveloperNetRevenue,
  calculateDeveloperProfit
} from "./systemMath";

/**
 * Calculates ONE month snapshot using constant inputs.
 *
 * No loops.
 * No time progression.
 * No growth.
 *
 * @param {Object} params
 * @returns {Object}
 */
export function calculateSingleMonthSnapshot({
  pricingModel,
  unitPrice,
  transactionsPerMonth,
  percentageRate,
  flatFee,
  developerMonthlyCost
}) {
  const grossValue = calculateGrossValue(
    unitPrice,
    transactionsPerMonth
  );

  const platformRevenue = calculatePlatformRevenue({
    pricingModel,
    grossValue,
    percentageRate,
    flatFee
  });

  const developerNetRevenue = calculateDeveloperNetRevenue(
    grossValue,
    platformRevenue
  );

  const developerProfit = calculateDeveloperProfit(
    developerNetRevenue,
    developerMonthlyCost
  );

  return {
    grossValue,
    platformRevenue,
    developerNetRevenue,
    developerProfit
  };
}

// ---------------------------------------------------
// DETERMINISTIC MONTH LOOP WITH GROWTH (PHASE 2)
// ---------------------------------------------------

/**
 * Runs deterministic month-by-month simulation with optional growth.
 *
 * Phase 2 Rules:
 * - Growth is deterministic
 * - Growth is external input only
 * - If growth rates = 0 → behaves exactly like Phase 1
 *
 * Conceptual Flow:
 * currentMonthState → snapshot → nextMonthState
 *
 * @param {Object} params
 * @returns {Array}
 */
// ---------------------------------------------------
// DETERMINISTIC MONTH LOOP WITH GROWTH (PHASE 2)
// PHASE 1 COMPATIBILITY GUARANTEED
// ---------------------------------------------------

// ---------------------------------------------------
// DETERMINISTIC MONTH LOOP WITH GROWTH + INNOVATION STATE (PHASE 3)
// ---------------------------------------------------

// ---------------------------------------------------
// DETERMINISTIC MONTH LOOP WITH EXPLICIT FEEDBACK FLOW (PHASE 3)
// ---------------------------------------------------

// Snapshot → Profit → Innovation → Growth Modifier → Next Month State


// ---------------------------------------------------
// DETERMINISTIC MONTH LOOP WITH STABILITY STATE (PHASE 4)
// ---------------------------------------------------

// ---------------------------------------------------
// DETERMINISTIC MONTH LOOP WITH FULL STABILITY + REGIME (PHASE 4)
// ---------------------------------------------------

export function runDeterministicMonthLoop({
  pricingModel,
  unitPrice,
  transactionsPerMonth,
  percentageRate,
  flatFee,
  developerMonthlyCost,
  simulationMonths,

  // Phase 2 Growth Inputs
  transactionGrowthRatePerMonth = 0,
  priceGrowthRatePerMonth = 0,

  // Phase 3 Innovation Inputs
  baseInnovationRate = 0,
  innovationEfficiencyFactor = 0,
  innovationDecayFactor = 0,
  innovationGrowthSensitivity = 0,

  // Phase 4 Stability Inputs
  survivalProfitThreshold = 0,
  collapseProfitThreshold = -100,
  stressSensitivityFactor = 1,
  collapseSpeedFactor = 1,
  collapseRiskThreshold = 100
}) {

  const monthlyTimeline = [];

  // ----- Mode Detection -----
  const isPhase3Mode =
    baseInnovationRate !== 0 ||
    innovationEfficiencyFactor !== 0 ||
    innovationDecayFactor !== 0 ||
    innovationGrowthSensitivity !== 0;

  const isPhase4Mode =
    survivalProfitThreshold !== 0 ||
    collapseProfitThreshold !== -100;

  const isPhase2Mode = !isPhase3Mode;
  const isPhase1Mode =
    isPhase2Mode &&
    transactionGrowthRatePerMonth === 0 &&
    priceGrowthRatePerMonth === 0;

  // ----- Month State Initialization -----
  let currentPrice = unitPrice;
  let currentTransactions = transactionsPerMonth;
  let currentInnovationCapacity = 0;
  let currentCollapseRisk = 0;

  for (let month = 1; month <= simulationMonths; month++) {
    if (!Number.isFinite(currentPrice)) {
  currentPrice = unitPrice;
}
if (!Number.isFinite(currentTransactions)) {
  currentTransactions = transactionsPerMonth;
}
if (!Number.isFinite(developerMonthlyCost)) {
  developerMonthlyCost = params.developerMonthlyCost;
}
    // ===============================
    // STEP A — Snapshot
    // ===============================
    const snapshot = calculateSingleMonthSnapshot({
      pricingModel,
      unitPrice: currentPrice,
      transactionsPerMonth: currentTransactions,
      percentageRate,
      flatFee,
      developerMonthlyCost
    });

    // ===============================
    // STEP B — Innovation
    // ===============================
    if (isPhase3Mode) {
      currentInnovationCapacity =
        calculateInnovationCapacity(
          snapshot.developerProfit,
          baseInnovationRate,
          innovationEfficiencyFactor,
          innovationDecayFactor
        );
    }

    // ===============================
    // STEP C — Stability Signals
    // ===============================
    let survivalScore = null;
    let stressIndex = null;
    let regimeLabel = null;

    if (isPhase4Mode) {

      survivalScore =
        calculateDeveloperSurvivalScore(
          snapshot.developerProfit,
          survivalProfitThreshold,
          collapseProfitThreshold
        );

      const profitVolatility = 0;

      const costPressureRatio =
        Math.max(
          0,
          developerMonthlyCost /
          Math.max(1, snapshot.developerNetRevenue)
        );

      const innovationBalanceSignal =
        Math.max(0, -currentInnovationCapacity);

      const extractionPressureRatio =
        Math.max(
          0,
          snapshot.platformRevenue /
          Math.max(1, snapshot.grossValue)
        );

      stressIndex =
        calculateSystemStressIndex(
          profitVolatility,
          costPressureRatio,
          innovationBalanceSignal,
          extractionPressureRatio,
          stressSensitivityFactor
        );

      currentCollapseRisk =
        calculateNextCollapseRisk(
          currentCollapseRisk,
          stressIndex,
          collapseSpeedFactor
        );

      regimeLabel =
        classifySystemRegime(
          survivalScore,
          currentCollapseRisk,
          collapseRiskThreshold
        );
    }

    // ===============================
    // STEP D — Timeline Storage
    // ===============================
    if (isPhase1Mode) {
      monthlyTimeline.push({
        month,
        ...snapshot
      });
    }
    else if (isPhase2Mode) {
      monthlyTimeline.push({
       month,
        ...snapshot,
        unitPrice: currentPrice,
        transactions: currentTransactions
        
      });
    }
    else if (!isPhase4Mode) {
      monthlyTimeline.push({
        month,
        ...snapshot,
        unitPrice: currentPrice,
        transactions: currentTransactions,
        innovationCapacity: currentInnovationCapacity
        
      });
    }
    else {
      monthlyTimeline.push({
        month,
        ...snapshot,
        unitPrice: currentPrice,
        transactions: currentTransactions,
        innovationCapacity: currentInnovationCapacity,
        survivalScore,
        stressIndex,
        collapseRisk: currentCollapseRisk,
        regimeLabel
        
      });
    }

    // ===============================
    // STEP E — Growth + Feedback
    // ===============================
    let finalTransactionGrowth =
      transactionGrowthRatePerMonth;
    let finalPriceGrowth =
      priceGrowthRatePerMonth;

    if (isPhase3Mode) {
      const innovationModifier =
        calculateInnovationGrowthModifier(
          currentInnovationCapacity,
          innovationGrowthSensitivity
        );

      finalTransactionGrowth += innovationModifier;
      finalPriceGrowth += innovationModifier;
    }

    // ===============================
    // STEP F — Next Month State
    // ===============================
    if (!isPhase1Mode) {

      currentTransactions =
        calculateNextMonthTransactions(
          currentTransactions,
          finalTransactionGrowth
        );

      currentPrice =
        calculateNextMonthPrice(
          currentPrice,
          finalPriceGrowth
        );
    }
  }

  return monthlyTimeline;
}



// Snapshot → Profit → Innovation → Growth → Next Month State



// ---------------------------------------------------
// CUMULATIVE TOTALS TRACKING (PHASE 1)
// ---------------------------------------------------

/**
 * Calculates cumulative totals from monthly timeline data.
 *
 * @param {Array} monthlyTimeline
 * @returns {Object}
 */
export function calculateCumulativeTotals(monthlyTimeline) {
  let totalPlatformRevenue = 0;
  let totalDeveloperNetRevenue = 0;
  let totalDeveloperProfit = 0;
  let totalDeveloperCost = 0;

  for (const monthData of monthlyTimeline) {
    totalPlatformRevenue += monthData.platformRevenue;
    totalDeveloperNetRevenue += monthData.developerNetRevenue;
    totalDeveloperProfit += monthData.developerProfit;

    // Developer cost can be derived from:
    // cost = net revenue - profit
    totalDeveloperCost +=
      monthData.developerNetRevenue - monthData.developerProfit;
  }

  return {
    totalPlatformRevenue,
    totalDeveloperNetRevenue,
    totalDeveloperProfit,
    totalDeveloperCost
  };
}


// ---------------------------------------------------
// BREAK-EVEN TIMELINE TRACKING (PHASE 1)
// ---------------------------------------------------

/**
 * Determines the month when cumulative developer profit
 * becomes greater than or equal to initial investment.
 *
 * If never reached → returns null
 *
 * @param {Array} monthlyTimeline
 * @param {number} initialInvestment
 * @returns {number | null}
 */
export function calculateBreakEvenMonth(
  monthlyTimeline,
  initialInvestment
) {
  let cumulativeProfit = 0;

  for (const monthData of monthlyTimeline) {
    cumulativeProfit += monthData.developerProfit;

    if (cumulativeProfit >= initialInvestment) {
      return monthData.month;
    }
  }

  return null;
}


// ---------------------------------------------------
// SIMULATION OUTPUT STRUCTURE (PHASE 1)
// ---------------------------------------------------

/**
 * Packages final deterministic simulation output.
 *
 * @param {Array} monthlyTimeline
 * @param {Object} cumulativeTotals
 * @param {number | null} breakEvenMonth
 * @returns {Object}
 */
export function buildSimulationOutput({
  monthlyTimeline,
  cumulativeTotals,
  breakEvenMonth
}) {
  return {
    monthlyTimeline,
    cumulativeTotals,
    breakEvenMonth
  };
}



// ---------------------------------------------------
// MAIN DETERMINISTIC SIMULATION ENGINE (PHASE 2 + METADATA)
// ---------------------------------------------------

// ---------------------------------------------------
// MAIN SIMULATION ENGINE (PHASE 3 + OPTIONAL INNOVATION METADATA)
// ---------------------------------------------------

export function runDeterministicSimulation(params) {
  const {
    transactionGrowthRatePerMonth = 0,
    priceGrowthRatePerMonth = 0,

    baseInnovationRate = 0,
    innovationEfficiencyFactor = 0,
    innovationDecayFactor = 0,
    innovationGrowthSensitivity = 0
  } = params;

  const monthlyTimeline = runDeterministicMonthLoop(params);

  const cumulativeTotals = calculateCumulativeTotals(
    monthlyTimeline
  );

  const breakEvenMonth = calculateBreakEvenMonth(
    monthlyTimeline,
    params.initialInvestment
  );

  // ----- Mode Detection -----
  const isPhase2Mode =
    baseInnovationRate === 0 &&
    innovationEfficiencyFactor === 0 &&
    innovationDecayFactor === 0 &&
    innovationGrowthSensitivity === 0;

  const isPhase1Mode =
    isPhase2Mode &&
    transactionGrowthRatePerMonth === 0 &&
    priceGrowthRatePerMonth === 0;

  const baseOutput = buildSimulationOutput({
    monthlyTimeline,
    cumulativeTotals,
    breakEvenMonth
  });

  // ----- Phase 3 Metadata -----
  if (!isPhase2Mode && monthlyTimeline.length > 0) {
    const lastMonth =
      monthlyTimeline[monthlyTimeline.length - 1];

    return {
      ...baseOutput,
      simulationMetadata: {
        transactionGrowthRate:
          transactionGrowthRatePerMonth,
        priceGrowthRate:
          priceGrowthRatePerMonth,
        finalMonthPrice: lastMonth.unitPrice,
        finalMonthTransactions: lastMonth.transactions,
        innovationEnabled: true
      }
    };
  }

  // Phase 1 + Phase 2 → No metadata change
  return baseOutput;
}







// ---------------------------------------------------
// PHASE 1 — CONSOLIDATED SIMULATION ENGINE API EXPORT
// ---------------------------------------------------

/**
 * Provides grouped access to Phase 1 simulation functions.
 * Does NOT replace individual exports.
 */

export const SimulationEngine = {
  calculateSingleMonthSnapshot,
  runDeterministicMonthLoop,
  calculateCumulativeTotals,
  calculateBreakEvenMonth,
  buildSimulationOutput,
  runDeterministicSimulation
};
