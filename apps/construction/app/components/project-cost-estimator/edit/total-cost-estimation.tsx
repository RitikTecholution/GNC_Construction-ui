import React from "react";

type TotalCostEstimationProps = {
  data: {
    preConstructionTotal: number;
    constructionTotal: number;
    totalProjectCostEstimation: number;
  };
};

function formatCurrency(value: number) {
  return value?.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  });
}

function TotalCostEstimation({ data }: TotalCostEstimationProps) {
  return (
    <div className="rounded-t-lg overflow-hidden bg-blue-400 text-white p-6">
      {/* Top section */}
      <div className="space-y-2">
        {/* Pre-Construction */}
        <div className="flex justify-between text-white/90">
          <span>Pre-Construction:</span>
          <span>{formatCurrency(data.preConstructionTotal) || '$0'}</span>
        </div>

        {/* Construction */}
        <div className="flex justify-between text-white/90">
          <span>Construction:</span>
          <span>{formatCurrency(data.constructionTotal) || '$0'}</span>
        </div>

        {/* Dotted Line */}
        <div className="border-t border-dotted border-white/50 my-4" />

        {/* Total */}
        <div className="flex justify-between items-center font-bold text-lg">
          <span>Total Project Cost Estimation</span>
          <span>{formatCurrency(data.totalProjectCostEstimation) || '$0'}</span>
        </div>
      </div>

      {/* Footer bar */}
      <div className="bg-blue-600 h-4 rounded-b-lg" />
    </div>
  );
}

export default TotalCostEstimation;
