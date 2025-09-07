import { useState, useMemo } from "react";

// Simple tax estimator (demo)
function estimateTax(annual) {
  let taxable = Math.max(0, annual - 250000);
  let tax = 0;
  if (taxable <= 250000) {
    tax = taxable * 0.05;
  } else if (taxable <= 750000) {
    tax = 250000 * 0.05 + (taxable - 250000) * 0.2;
  } else {
    tax = 250000 * 0.05 + 500000 * 0.2 + (taxable - 750000) * 0.3;
  }
  return Math.round(Math.max(0, tax));
}

export default function Calculator({ onResult }) {
  const [monthly, setMonthly] = useState(50000);
  const annual = useMemo(() => monthly * 12, [monthly]);

  const basic = Math.round(annual * 0.4);
  const hra = Math.round(annual * 0.2);
  const allowances = Math.round(annual * 0.25);
  const deductions = Math.round(annual * 0.1);
  const tax = estimateTax(annual);
  const net = Math.round(annual - tax - deductions);

  return (
    <div className="bg-white shadow-md rounded p-6 max-w-md mx-auto">
      <h2 className="text-lg font-bold mb-4">Salary Calculator</h2>
      <label className="block text-sm mb-2">Monthly CTC (₹)</label>
      <input
        type="range"
        min="10000"
        max="500000"
        step="1000"
        value={monthly}
        onChange={(e) => setMonthly(Number(e.target.value))}
        className="w-full"
      />
      <div className="flex justify-between items-center mt-2">
        <div className="font-mono">₹{monthly.toLocaleString()}</div>
        <div className="text-sm text-slate-500">Annual: ₹{annual.toLocaleString()}</div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="p-3 bg-gray-50 rounded">
          <div className="text-xs text-slate-500">Estimated Tax</div>
          <div className="font-semibold">₹{tax.toLocaleString()}</div>
        </div>
        <div className="p-3 bg-gray-50 rounded">
          <div className="text-xs text-slate-500">Net (after tax+deductions)</div>
          <div className="font-semibold">₹{net.toLocaleString()}</div>
        </div>
        <div className="p-3 bg-gray-50 rounded">
          <div className="text-xs text-slate-500">Total Deductions</div>
          <div className="font-semibold">₹{deductions.toLocaleString()}</div>
        </div>
        <div className="p-3 bg-gray-50 rounded">
          <div className="text-xs text-slate-500">Basic</div>
          <div className="font-semibold">₹{basic.toLocaleString()}</div>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          onClick={() => onResult && onResult({ basic, hra, allowances, deductions, tax, net })}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          View Chart
        </button>
        <button
          onClick={() => { navigator.clipboard?.writeText(`Annual CTC: ₹${annual}`); }}
          className="px-4 py-2 border rounded"
        >
          Copy Annual
        </button>
      </div>
    </div>
  );
}
