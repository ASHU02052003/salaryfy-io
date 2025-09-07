import { useState } from "react";
import Calculator from "../components/Calculator";
import Chart from "../components/Chart";

export default function Salary() {
  const [data, setData] = useState(null);

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">Salary Breakdown</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <Calculator onResult={(d) => setData(d)} />
        {data ? <Chart data={data} /> : <div className="p-6 bg-gray-50 rounded">Use the calculator to view a graphical breakdown here.</div>}
      </div>
    </section>
  );
}
