export default function Education() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Financial Education</h1>
      <p className="text-sm text-slate-600">Learn how to manage your money, save for the future, and invest wisely.</p>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-gray-50 rounded">
          <h3 className="font-semibold">Emergency Fund 101</h3>
          <p className="text-sm text-slate-500 mt-2">How to build an emergency fund and why it matters.</p>
        </div>
        <div className="p-4 bg-gray-50 rounded">
          <h3 className="font-semibold">Investing for Beginners</h3>
          <p className="text-sm text-slate-500 mt-2">SIP, mutual funds, and asset allocation basics.</p>
        </div>
        <div className="p-4 bg-gray-50 rounded">
          <h3 className="font-semibold">Retirement Planning</h3>
          <p className="text-sm text-slate-500 mt-2">Simple steps to start planning early for retirement.</p>
        </div>
      </div>
    </section>
  );
}
