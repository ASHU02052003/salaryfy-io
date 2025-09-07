import Calculator from "../components/Calculator";
import Chart from "../components/Chart";
import { useState } from "react";

export default function Home() {
  const [result, setResult] = useState(null);

  return (
    <div className="space-y-8">
      <section className="grid md:grid-cols-2 gap-6 items-center">
        <div>
          <h1 className="text-4xl font-bold">Clarity in Salary. Clarity in Life.</h1>
          <p className="mt-3 text-slate-600">Understand your CTC, tax and take smarter money decisions. Use Salaryfy's simple calculator and guides to plan better.</p>
          <div className="mt-6 flex gap-3">
            <a href="/salary" className="bg-blue-600 text-white px-4 py-2 rounded">Try Calculator</a>
            <a href="/education" className="px-4 py-2 border rounded">Learn More</a>
          </div>
        </div>
        <div>
          <Calculator onResult={(data) => setResult(data)} />
        </div>
      </section>

      {result && (
        <section>
          <Chart data={result} />
        </section>
      )}

      <section className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gray-50 rounded">
          <h3 className="font-semibold">Salary Breakdowns</h3>
          <p className="text-sm text-slate-500 mt-2">Learn about how employers structure CTC and take-home pay.</p>
        </div>
        <div className="p-4 bg-gray-50 rounded">
          <h3 className="font-semibold">Tax Basics</h3>
          <p className="text-sm text-slate-500 mt-2">Simple explanations of income tax slabs and deductions.</p>
        </div>
        <div className="p-4 bg-gray-50 rounded">
          <h3 className="font-semibold">Investing 101</h3>
          <p className="text-sm text-slate-500 mt-2">Short guides to get started with SIPs, mutual funds and emergency funds.</p>
        </div>
      </section>
    </div>
  );
}
