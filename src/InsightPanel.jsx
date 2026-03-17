import React from "react";

function InsightPanel({ simulationResults }) {

  if (!simulationResults || !simulationResults.monthlyTimeline) {
    return null;
  }

  const finalMonth =
    simulationResults.monthlyTimeline[
      simulationResults.monthlyTimeline.length - 1
    ];

  if (!finalMonth) return null;

  let insightMessage = "System running without advanced signals.";

  // Phase 4 regime-based messaging
  if (finalMonth.regimeLabel !== undefined) {
    if (finalMonth.regimeLabel === "Stable") {
      insightMessage = "System is in a stable regime.";
    } else if (finalMonth.regimeLabel === "Stressed") {
      insightMessage = "System is under stress.";
    } else if (finalMonth.regimeLabel === "Pre-Collapse") {
      insightMessage = "System approaching collapse threshold.";
    } else if (finalMonth.regimeLabel === "Collapse") {
      insightMessage = "System has entered collapse regime.";
    }
  }
  // Phase 3 fallback
  else if (finalMonth.innovationCapacity !== undefined) {
    insightMessage = "Innovation feedback system active.";
  }

  return (
    <div style={{ marginTop: "20px", padding: "10px", border: "1px solid #ccc" }}>
      <strong>System Insight:</strong>
      <div>{insightMessage}</div>
    </div>
  );
}

export default InsightPanel;