
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <nav className="flex justify-between items-center px-8 py-4 shadow-sm">
        <h1 className="text-2xl font-bold">TrustScan</h1>
        <a href="/pricing" className="text-sm font-medium hover:underline">Pricing</a>
      </nav>

      <section className="flex flex-col items-center justify-center text-center px-6 py-24">
        <h2 className="text-4xl font-bold mb-6">
          Know if your website builds trust — in 30 seconds.
        </h2>
        <p className="max-w-xl text-lg text-gray-600 mb-8">
          Instantly scan your website for security gaps that may affect
          customer confidence and brand credibility.
        </p>
        <a
          href="/app"
          className="bg-black text-white px-8 py-3 rounded-xl text-lg"
        >
          Scan My Website
        </a>
      </section>

      <footer className="border-t py-6 text-center text-sm text-gray-500">
        © 2026 TrustScan · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a>
      </footer>
    </div>
  );
}
