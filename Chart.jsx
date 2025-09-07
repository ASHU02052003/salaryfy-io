import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

const COLORS = ["#2563eb", "#06b6d4", "#f59e0b", "#10b981", "#ef4444"];

export default function Chart({ data }) {
  if (!data) {
    return <div className="p-6 bg-white rounded shadow text-center">No data to display. Use the calculator to generate a breakdown.</div>;
  }

  const chartData = [
    { name: "Basic", value: data.basic },
    { name: "HRA", value: data.hra },
    { name: "Allowances", value: data.allowances },
    { name: "Deductions", value: data.deductions },
    { name: "Tax", value: data.tax },
  ];

  return (
    <div className="bg-white shadow-md rounded p-4">
      <h3 className="text-lg font-semibold mb-3">Salary Breakdown</h3>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
