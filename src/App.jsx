// -------------------------------
// GROUPED INPUT STATE (PHASE 5)
// -------------------------------

import { useState, useMemo} from "react";
import { runDeterministicSimulation } from "./simulationEngine";
import InputPanel from "./InputPanel";
import OutputPanel from "./OutputPanel";
import InsightPanel from "./InsightPanel";
import ExtractionChart from "./ExtractionChart";
import BoundaryChart from "./BoundaryChart";

// ------------------------------------
// STRUCTURAL SCENARIO PRESET SCHEMA
// ------------------------------------

/*
Each scenario preset must follow this structure.

Presets only configure the model inputs.
They never modify simulation logic.
*/

const SCENARIO_PRESET_SCHEMA = {
  name: "",
  description: "",

  coreEconomicInputs: {
    percentageRate: 0,
    unitPrice: 0,
    developerMonthlyCost: 0
  },

  growthInputs: {
    transactionGrowthRatePerMonth: 0,
    priceGrowthRatePerMonth: 0
  },

  innovationInputs: {
    innovationInvestmentRate: 0,
    innovationEfficiency: 0
  },

  stabilityInputs: {
    survivalProfitThreshold: 0,
    collapseProfitThreshold: 0
  }
};


// ------------------------------------
// STRUCTURAL SCENARIO LIBRARY
// ------------------------------------

const SCENARIO_PRESETS = [

  {
    name: "Balanced Ecosystem",
    description:
      "Moderate platform extraction with sustainable developer economics and steady ecosystem growth.",

    coreEconomicInputs: {
      percentageRate: 0.20,
      unitPrice: 10,
      developerMonthlyCost: 400
    },

    growthInputs: {
      transactionGrowthRatePerMonth: 0.02,
      priceGrowthRatePerMonth: 0
    },

    innovationInputs: {
      innovationInvestmentRate: 0.15,
      innovationEfficiency: 1
    },

    stabilityInputs: {
      survivalProfitThreshold: 50,
      collapseProfitThreshold: -100
    }
  },

  {
    name: "High Extraction Platform",
    description:
      "Platform captures a large share of value, creating pressure on developer sustainability.",

    coreEconomicInputs: {
      percentageRate: 0.35,
      unitPrice: 10,
      developerMonthlyCost: 400
    },

    growthInputs: {
      transactionGrowthRatePerMonth: 0.015,
      priceGrowthRatePerMonth: 0
    },

    innovationInputs: {
      innovationInvestmentRate: 0.10,
      innovationEfficiency: 0.9
    },

    stabilityInputs: {
      survivalProfitThreshold: 50,
      collapseProfitThreshold: -100
    }
  },

  {
    name: "Open Infrastructure Ecosystem",
    description:
      "Low extraction environment that encourages developer growth and innovation.",

    coreEconomicInputs: {
      percentageRate: 0.05,
      unitPrice: 10,
      developerMonthlyCost: 400
    },

    growthInputs: {
      transactionGrowthRatePerMonth: 0.03,
      priceGrowthRatePerMonth: 0
    },

    innovationInputs: {
      innovationInvestmentRate: 0.20,
      innovationEfficiency: 1.2
    },

    stabilityInputs: {
      survivalProfitThreshold: 50,
      collapseProfitThreshold: -100
    }
  },

  {
    name: "Innovation Driven Expansion",
    description:
      "Strong innovation investment and ecosystem growth drive long-term expansion.",

    coreEconomicInputs: {
      percentageRate: 0.15,
      unitPrice: 10,
      developerMonthlyCost: 400
    },

    growthInputs: {
      transactionGrowthRatePerMonth: 0.04,
      priceGrowthRatePerMonth: 0
    },

    innovationInputs: {
      innovationInvestmentRate: 0.25,
      innovationEfficiency: 1.3
    },

    stabilityInputs: {
      survivalProfitThreshold: 50,
      collapseProfitThreshold: -100
    }
  },

  {
    name: "Collapse Zone",
    description:
      "High extraction combined with weak growth pushes the ecosystem toward collapse.",

    coreEconomicInputs: {
      percentageRate: 0.50,
      unitPrice: 10,
      developerMonthlyCost: 400
    },

    growthInputs: {
      transactionGrowthRatePerMonth: 0.005,
      priceGrowthRatePerMonth: 0
    },

    innovationInputs: {
      innovationInvestmentRate: 0.05,
      innovationEfficiency: 0.8
    },

    stabilityInputs: {
      survivalProfitThreshold: 50,
      collapseProfitThreshold: -100
    }
  }

];


function App() {

  // -------------------------------
  // Core Economic Inputs
  // -------------------------------
  const [coreEconomicInputs, setCoreEconomicInputs] = useState({
    pricingModel: "percentage",
    unitPrice: 100,
    transactionsPerMonth: 100,
    percentageRate: 0.3,
    flatFee: 0,
    developerMonthlyCost: 2000,
    simulationMonths: 12
  });

  // -------------------------------
  // Growth Inputs
  // -------------------------------
  const [growthInputs, setGrowthInputs] = useState({
    transactionGrowthRatePerMonth: 0,
    priceGrowthRatePerMonth: 0
  });

  // -------------------------------
  // Innovation Inputs
  // -------------------------------
  const [innovationInputs, setInnovationInputs] = useState({
    baseInnovationRate: 0,
    innovationEfficiencyFactor: 0,
    innovationDecayFactor: 0,
    innovationGrowthSensitivity: 0
  });

  // -------------------------------
  // Stability Inputs
  // -------------------------------
  const [stabilityInputs, setStabilityInputs] = useState({
    survivalProfitThreshold: 0,
    collapseProfitThreshold: -100,
    stressSensitivityFactor: 1,
    collapseSpeedFactor: 1,
    collapseRiskThreshold: 100
  });

  // -------------------------------
  // Simulation Results
  // -------------------------------
  const [simulationResults, setSimulationResults] = useState(null);

  const [selectedScenarioIndex, setSelectedScenarioIndex] = useState(null);

  
  // ------------------------------------
// SCENARIO PRESET LOADER
// ------------------------------------

function loadScenarioPreset(preset) {

  if (!preset) return;

  setCoreEconomicInputs((prev) => ({
  ...prev,
  ...preset.coreEconomicInputs
}));

  setGrowthInputs((prev) => ({
  ...prev,
  ...preset.growthInputs
}));

setInnovationInputs((prev) => ({
  ...prev,
  baseInnovationRate: preset.innovationInputs.innovationInvestmentRate,
  innovationEfficiencyFactor: preset.innovationInputs.innovationEfficiency
}));

setStabilityInputs((prev) => ({
  ...prev,
  ...preset.stabilityInputs
}));

}
  

  // -------------------------------
// SIMULATION TRIGGER (PHASE 5)
// -------------------------------

const runSimulation = () => {

  const simulationInput = {
    ...coreEconomicInputs,
    ...growthInputs,
    ...innovationInputs,
    ...stabilityInputs
  };

  const result = runDeterministicSimulation(simulationInput);

  setSimulationResults(result);
};

// -------------------------------
// EXTRACTION DATA SHAPING (PHASE 6)
// -------------------------------

const prepareExtractionChartData = (simulationResults) => {
  if (!simulationResults || !simulationResults.monthlyTimeline) {
    return [];
  }

  return simulationResults.monthlyTimeline.map((monthData) => {

    const grossValue = monthData.grossValue ?? 0;
    const platformRevenue = monthData.platformRevenue ?? 0;

    // 🔒 Locked Metric:
    // ExtractionRate = platformRevenue / grossValue
    // Safe Division Handling:
    // If grossValue === 0 → extractionRate = 0

    const extractionRate =
      grossValue === 0
        ? 0
        : platformRevenue / grossValue;

    return {
      month: monthData.month,
      extractionRate
    };
  });
};

// -------------------------------
// PREPARE EXTRACTION DATA SAFELY
// -------------------------------

const preparedExtractionData = prepareExtractionChartData(simulationResults);

// -------------------------------
// PHASE MAP GRID CONFIGURATION
// -------------------------------

// X-Axis: Platform Extraction Rate
const EXTRACTION_MIN = 0.0;
const EXTRACTION_MAX = 0.6;
const EXTRACTION_STEP = 0.03;

// Y-Axis: Transaction Growth Rate
const GROWTH_MIN = 0.0;
const GROWTH_MAX = 0.08;
const GROWTH_STEP = 0.004;

// -------------------------------
// PHASE MAP SIMULATION GENERATOR
// -------------------------------

const generatePhaseMapData = () => {

  const results = []; 

  let simulationCount = 0;

  for (let extraction = EXTRACTION_MIN; extraction <= EXTRACTION_MAX; extraction += EXTRACTION_STEP) {

    for (let growth = GROWTH_MIN; growth <= GROWTH_MAX; growth += GROWTH_STEP) {

      // Grid safety cap
      if (simulationCount >= 400) break;

      
      const simulationInput = {
  ...coreEconomicInputs,
  ...growthInputs,
  ...innovationInputs,
  ...stabilityInputs,

  percentageRate: extraction,
  transactionGrowthRatePerMonth: growth,
  transactionsPerMonth: coreEconomicInputs.transactionsPerMonth,
  unitPrice: coreEconomicInputs.unitPrice
};

      const simulationResult = runDeterministicSimulation(simulationInput);

      const timeline = simulationResult?.monthlyTimeline;

      const finalMonth =
        timeline && timeline.length > 0
          ? timeline[timeline.length - 1]
          : null;

      const regimeLabel = finalMonth?.regimeLabel ?? "Unknown";

      results.push({
        extractionRate: extraction,
        transactionGrowthRate: growth,
        regimeLabel
      });

      simulationCount++;
    }
  }

  return results;
};

const phaseMapData = useMemo(() => generatePhaseMapData(), []);
// -------------------------------
// REGIME COLOR MAPPING
// -------------------------------

const getRegimeColor = (regimeLabel) => {

  switch (regimeLabel) {
    case "Stable":
      return "green";

    case "Stressed":
      return "yellow";

    case "Pre-Collapse":
      return "orange";

    case "Collapse":
      return "red";

    default:
      return "gray";
  }

};



  return (
  <div style={{ padding: "20px", maxWidth: "1100px", margin: "0 auto" }}>
    <h2>Platform Ecosystem Simulator</h2>

    

<div style={{ marginBottom: "25px" }}>
  <label style={{ marginRight: "10px" }}>
    Structural Scenario:
  </label>

  <select
   onChange={(e) => {
  const presetIndex = Number(e.target.value);
  setSelectedScenarioIndex(presetIndex);

  const preset = SCENARIO_PRESETS[presetIndex];
  loadScenarioPreset(preset);
 }}
  >
    <option value="">Select Scenario</option>

    {SCENARIO_PRESETS.map((preset, index) => (
      <option key={index} value={index}>
        {preset.name}
      </option>
    ))}
  </select>
  {selectedScenarioIndex !== null && SCENARIO_PRESETS[selectedScenarioIndex] && (
  <div style={{ marginBottom: "20px", padding: "10px", background: "#f5f5f5" }}>
    <strong>
      {SCENARIO_PRESETS[selectedScenarioIndex].name}
    </strong>

    <p style={{ margin: "5px 0 0 0" }}>
      {SCENARIO_PRESETS[selectedScenarioIndex].description}
    </p>
  </div>
 )}
 </div>
<div style={{ marginBottom: "25px" }}>
    <InputPanel
      coreEconomicInputs={coreEconomicInputs}
      setCoreEconomicInputs={setCoreEconomicInputs}
      growthInputs={growthInputs}
      setGrowthInputs={setGrowthInputs}
      innovationInputs={innovationInputs}
      setInnovationInputs={setInnovationInputs}
      stabilityInputs={stabilityInputs}
      setStabilityInputs={setStabilityInputs}
    />
</div>
<div style={{ marginBottom: "25px" }}>
    <button
  onClick={runSimulation}
  style={{ marginTop: "20px", padding: "8px 12px" }}
>
  Run Simulation
</button>
</div>

    <OutputPanel simulationResults={simulationResults} />
    <InsightPanel simulationResults={simulationResults} />
    <ExtractionChart data={preparedExtractionData} />
    <BoundaryChart data={phaseMapData} getRegimeColor={getRegimeColor} />
  </div>
);

}

export default App;