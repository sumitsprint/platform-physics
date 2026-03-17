import React from "react";

function ExtractionChart({ data }) {

  if (!data || data.length === 0) {
    return (
      <div style={{ marginTop: "20px" }}>
        No extraction data available.
      </div>
    );
  }

  const width = 500;
  const height = 200;
  const padding = 40;

  const maxMonth = Math.max(...data.map(d => d.month));
  const maxRate = Math.max(...data.map(d => d.extractionRate), 0.0001);

  const points = data.map(d => {
    const x =
      padding +
      ((d.month - 1) / (maxMonth - 1 || 1)) *
      (width - 2 * padding);

    const y =
      height -
      padding -
      (d.extractionRate / maxRate) *
      (height - 2 * padding);

    return `${x},${y}`;
  }).join(" ");

  return (
    <div style={{ marginTop: "30px" }}>
      <h3>Extraction Rate Over Time</h3>

      <svg width={width} height={height}>

        {/* X Axis */}
        <line
          x1={padding}
          y1={height - padding}
          x2={width - padding}
          y2={height - padding}
          stroke="black"
        />

        {/* Y Axis */}
        <line
          x1={padding}
          y1={padding}
          x2={padding}
          y2={height - padding}
          stroke="black"
        />

        {/* Line Graph */}
        <polyline
          fill="none"
          stroke="blue"
          strokeWidth="2"
          points={points}
        />

      </svg>
    </div>
  );
}

export default ExtractionChart;