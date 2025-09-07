export default function Tax() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Income Tax Info</h1>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-gray-50 rounded">
          <h3 className="font-semibold">Tax Slabs (Demo)</h3>
          <ul className="list-disc pl-5 mt-2">
            <li>Up to ₹2,50,000 — Nil</li>
            <li>₹2,50,001 to ₹5,00,000 — 5%</li>
            <li>₹5,00,001 to ₹10,00,000 — 20%</li>
            <li>Above ₹10,00,000 — 30%</li>
          </ul>
        </div>
        <div className="p-4 bg-gray-50 rounded">
          <h3 className="font-semibold">Common Deductions</h3>
          <ul className="list-disc pl-5 mt-2">
            <li>80C (Investments) — up to ₹1,50,000</li>
            <li>80D (Health Insurance)</li>
            <li>Standard deduction ₹50,000 (if applicable)</li>
          </ul>
        </div>
        <div className="p-4 bg-gray-50 rounded">
          <h3 className="font-semibold">Tax Planning Tips</h3>
          <p className="text-sm text-slate-500 mt-2">Diversify investments, use tax-saving instruments under 80C and plan salary components.</p>
        </div>
        <div className="p-4 bg-gray-50 rounded">
          <h3 className="font-semibold">Disclaimer</h3>
          <p className="text-sm text-slate-500 mt-2">This is a demo estimator for educational purposes. For exact tax calculations consult a CA or official resources.</p>
        </div>
      </div>
    </section>
  );
}
