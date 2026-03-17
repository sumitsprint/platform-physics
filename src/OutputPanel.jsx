import React from "react";

function OutputPanel({ simulationResults }) {

  if (!simulationResults) {
    return <div style={{ marginTop: "20px" }}>No simulation run yet.</div>;
  }

  const { monthlyTimeline } = simulationResults;

  if (!monthlyTimeline || monthlyTimeline.length === 0) {
    return <div style={{ marginTop: "20px" }}>No data available.</div>;
  }

  const finalMonth = monthlyTimeline[monthlyTimeline.length - 1];

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Final Month Summary</h3>

      <div>Revenue: {finalMonth?.developerNetRevenue ?? "N/A"}</div>
      <div>Profit: {finalMonth?.developerProfit ?? "N/A"}</div>

      {/* Phase 3 (Innovation) */}
      {finalMonth?.innovationCapacity !== undefined && (
        <div>Innovation Capacity: {finalMonth.innovationCapacity}</div>
      )}

      {/* Phase 4 (Stability) */}
      {finalMonth?.survivalScore !== undefined && (
        <div>Survival Score: {finalMonth.survivalScore}</div>
      )}

      {finalMonth?.collapseRisk !== undefined && (
        <div>Collapse Risk: {finalMonth.collapseRisk}</div>
      )}

      {finalMonth?.regimeLabel !== undefined && (
        <div>Regime: {finalMonth.regimeLabel}</div>
      )}
    </div>
  );
}

export default OutputPanel;