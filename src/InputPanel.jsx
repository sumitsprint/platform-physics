import React from "react";

function InputPanel({
  coreEconomicInputs,
  setCoreEconomicInputs,
  growthInputs,
  setGrowthInputs,
  innovationInputs,
  setInnovationInputs,
  stabilityInputs,
  setStabilityInputs
}) {

  // -----------------------------
  // Core Economic Input Handlers
  // -----------------------------

  const updateCoreEconomic = (field, value) => {
    setCoreEconomicInputs({
      ...coreEconomicInputs,
      [field]: value
    });
  };

  const updateGrowth = (field, value) => {
    setGrowthInputs({
      ...growthInputs,
      [field]: value
    });
  };

  const updateInnovation = (field, value) => {
    setInnovationInputs({
      ...innovationInputs,
      [field]: value
    });
  };

  const updateStability = (field, value) => {
    setStabilityInputs({
      ...stabilityInputs,
      [field]: value
    }); 
  };

  return (
    <div style={{ marginTop: "20px" }}>

      <h3>Core Economic Inputs</h3>

      <label>
        Unit Price:
        <input
          type="number"
          value={coreEconomicInputs.unitPrice}
          onChange={(e) =>
            updateCoreEconomic("unitPrice", Number(e.target.value))
          }
        />
      </label>

      <br />

      <label>
        Transactions Per Month:
        <input
          type="number"
          value={coreEconomicInputs.transactionsPerMonth}
          onChange={(e) =>
            updateCoreEconomic("transactionsPerMonth", Number(e.target.value))
          }
        />
      </label>

      <br />

      <label>
        Platform Percentage Rate:
        <input
          type="number"
          step="0.01"
          value={coreEconomicInputs.percentageRate}
          onChange={(e) =>
            updateCoreEconomic("percentageRate", Number(e.target.value))
          }
        />
      </label>

      <br />

      <label>
        Developer Monthly Cost:
        <input
          type="number"
          value={coreEconomicInputs.developerMonthlyCost}
          onChange={(e) =>
            updateCoreEconomic("developerMonthlyCost", Number(e.target.value))
          }
        />
      </label>

      <br />

      <label>
        Simulation Months:
        <input
          type="number"
          value={coreEconomicInputs.simulationMonths}
          onChange={(e) =>
            updateCoreEconomic("simulationMonths", Number(e.target.value))
          }
        />
      </label>

      <h3 style={{ marginTop: "20px" }}>Growth Inputs</h3>

      <label>
        Transaction Growth Rate / Month:
        <input
          type="number"
          step="0.01"
          value={growthInputs.transactionGrowthRatePerMonth}
          onChange={(e) =>
            updateGrowth(
              "transactionGrowthRatePerMonth",
              Number(e.target.value)
            )
          }
        />
      </label>

      <br />

      <label>
        Price Growth Rate / Month:
        <input
          type="number"
          step="0.01"
          value={growthInputs.priceGrowthRatePerMonth}
          onChange={(e) =>
            updateGrowth("priceGrowthRatePerMonth", Number(e.target.value))
          }
        />
      </label>

      <h3 style={{ marginTop: "20px" }}>Innovation Inputs</h3>

      <label>
        Base Innovation Rate:
        <input
          type="number"
          step="0.01"
          value={innovationInputs.baseInnovationRate}
          onChange={(e) =>
            updateInnovation("baseInnovationRate", Number(e.target.value))
          }
        />
      </label>

      <br />

      <label>
        Innovation Efficiency Factor:
        <input
          type="number"
          step="0.01"
          value={innovationInputs.innovationEfficiencyFactor}
          onChange={(e) =>
            updateInnovation(
              "innovationEfficiencyFactor",
              Number(e.target.value)
            )
          }
        />
      </label>

      <br />

      <label>
        Innovation Decay Factor:
        <input
          type="number"
          step="0.01"
          value={innovationInputs.innovationDecayFactor}
          onChange={(e) =>
            updateInnovation("innovationDecayFactor", Number(e.target.value))
          }
        />
      </label>

      <br />

      <label>
        Innovation Growth Sensitivity:
        <input
          type="number"
          step="0.01"
          value={innovationInputs.innovationGrowthSensitivity}
          onChange={(e) =>
            updateInnovation(
              "innovationGrowthSensitivity",
              Number(e.target.value)
            )
          }
        />
      </label>

      <h3 style={{ marginTop: "20px" }}>Stability Inputs</h3>

      <label>
        Survival Profit Threshold:
        <input
          type="number"
          value={stabilityInputs.survivalProfitThreshold}
          onChange={(e) =>
            updateStability(
              "survivalProfitThreshold",
              Number(e.target.value)
            )
          }
        />
      </label>

      <br />

      <label>
        Collapse Profit Threshold:
        <input
          type="number"
          value={stabilityInputs.collapseProfitThreshold}
          onChange={(e) =>
            updateStability(
              "collapseProfitThreshold",
              Number(e.target.value)
            )
          }
        />
      </label>

      <br />

      <label>
        Stress Sensitivity Factor:
        <input
          type="number"
          step="0.01"
          value={stabilityInputs.stressSensitivityFactor}
          onChange={(e) =>
            updateStability(
              "stressSensitivityFactor",
              Number(e.target.value)
            )
          }
        />
      </label>

      <br />

      <label>
        Collapse Speed Factor:
        <input
          type="number"
          step="0.01"
          value={stabilityInputs.collapseSpeedFactor}
          onChange={(e) =>
            updateStability(
              "collapseSpeedFactor",
              Number(e.target.value)
            )
          }
        />
      </label>

      <br />

      <label>
        Collapse Risk Threshold:
        <input
          type="number"
          value={stabilityInputs.collapseRiskThreshold}
          onChange={(e) =>
            updateStability(
              "collapseRiskThreshold",
              Number(e.target.value)
            )
          }
        />
      </label>

    </div>
  );
}

export default InputPanel;