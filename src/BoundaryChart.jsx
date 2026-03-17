import React from "react";

function BoundaryChart({ data, getRegimeColor }) {

  if (!data || data.length === 0) {
    return (
      <div style={{ marginTop: "30px" }}>
        No phase map data available.
      </div>
    );
  }

  const cellSize = 12;

  const width = 500;
  const height = 500;

  const padding = 40;
  const maxExtractionRate = Math.max(...data.map(d => d.extractionRate));
  const maxTransactionGrowthRate = Math.max(...data.map(d => d.transactionGrowthRate));

  return (
    <div style={{ marginTop: "40px" }}>
      <h3>System Phase Map</h3>
      

      <svg width = {width} height = {height}>
        {data.map((cell, index) => {
          const x = 
          padding + ((cell.extractionRate/maxExtractionRate) * (width - 2 * padding));
          const y = 
          height - padding - ((cell.transactionGrowthRate/maxTransactionGrowthRate) * (height - 2 * padding));
          return (
            
          <rect
          key  ={index}
          x = {x}
          y = {y}
          width = {cellSize}
          height = {cellSize}
          fill = {getRegimeColor(cell.regimeLabel)}
          stroke = "none"
          />
          )
        })}
      </svg>
    </div>
  );
}

export default BoundaryChart;

