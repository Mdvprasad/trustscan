
export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gray-50 px-8 py-20">
      <h1 className="text-4xl font-bold text-center mb-12">Pricing</h1>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="bg-white p-8 rounded-2xl shadow">
          <h2 className="text-2xl font-bold mb-4">Free</h2>
          <p className="mb-6 text-gray-600">For small site owners</p>
          <ul className="space-y-2 text-sm">
            <li>✓ 3 scans per day</li>
            <li>✓ Basic trust score</li>
            <li>✓ Public share link</li>
          </ul>
        </div>

        <div className="bg-black text-white p-8 rounded-2xl shadow">
          <h2 className="text-2xl font-bold mb-4">Pro – $12/month</h2>
          <p className="mb-6 text-gray-300">For growing businesses</p>
          <ul className="space-y-2 text-sm">
            <li>✓ Unlimited scans</li>
            <li>✓ Downloadable PDF reports</li>
            <li>✓ Scan history (coming soon)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
