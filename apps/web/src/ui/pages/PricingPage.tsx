import { Link } from 'react-router-dom';

const tiers = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Quick security checks for personal projects.',
    features: [
      '14 security checks per scan',
      'PDF report download',
      'Shareable scan links',
      'Unlimited scans',
    ],
    cta: 'Run Free Scan',
    ctaLink: '/',
    highlight: false,
    available: true,
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/month',
    description: 'Advanced scanning for professional developers.',
    features: [
      'Everything in Free',
      'Scheduled scans',
      'Email alerts on new issues',
      'Multi-domain dashboard',
      'API access',
    ],
    cta: 'Coming soon',
    ctaLink: '#',
    highlight: true,
    available: false,
  },
  {
    name: 'Agency',
    price: '$79',
    period: '/month',
    description: 'White-label scanning for agencies and teams.',
    features: [
      'Everything in Pro',
      'Unlimited domains',
      'White-label PDF reports',
      'Team member access',
      'Priority support',
    ],
    cta: 'Coming soon',
    ctaLink: '#',
    highlight: false,
    available: false,
  },
];

const checks = [
  'HTTPS enforcement',
  'Security headers (CSP, HSTS, X-Frame-Options, etc.)',
  'Open redirect detection',
  'Server information leaks',
  'Mixed content detection',
  'Cookie security flags',
  'Bot protection detection',
  'DNS configuration',
  'Certificate validity',
  'Response time analysis',
];

const notChecked = [
  'SQL injection testing',
  'XSS payload injection',
  'Authentication bypass',
  'Server-side vulnerability scanning',
  'Port scanning',
  'Any destructive or invasive testing',
];

export function PricingPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
      {/* Hero */}
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight mb-4">
          Simple pricing for fast security checks
        </h1>
        <p className="text-lg text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">
          Start scanning for free. Upgrade when your team needs more.
        </p>
      </div>

      {/* Pricing cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`relative rounded-3xl p-8 ${
              tier.highlight
                ? 'bg-blue-600 text-white ring-2 ring-blue-600 shadow-xl shadow-blue-600/20'
                : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800'
            }`}
          >
            {tier.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Popular
              </span>
            )}
            <h3 className={`text-xl font-bold mb-1 ${tier.highlight ? 'text-white' : 'text-zinc-900 dark:text-zinc-100'}`}>
              {tier.name}
            </h3>
            <p className={`text-sm mb-6 ${tier.highlight ? 'text-blue-100' : 'text-zinc-500 dark:text-zinc-400'}`}>
              {tier.description}
            </p>
            <div className="flex items-baseline gap-1 mb-6">
              <span className={`text-4xl font-bold ${tier.highlight ? 'text-white' : 'text-zinc-900 dark:text-zinc-100'}`}>
                {tier.price}
              </span>
              <span className={`text-sm ${tier.highlight ? 'text-blue-200' : 'text-zinc-400'}`}>
                {tier.period}
              </span>
            </div>
            <ul className="space-y-3 mb-8">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm">
                  <svg className={`w-4 h-4 mt-0.5 flex-shrink-0 ${tier.highlight ? 'text-blue-200' : 'text-blue-600 dark:text-blue-400'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className={tier.highlight ? 'text-blue-50' : 'text-zinc-600 dark:text-zinc-300'}>{feature}</span>
                </li>
              ))}
            </ul>
            {tier.available ? (
              <Link
                to={tier.ctaLink}
                className={`block w-full text-center py-3 rounded-xl font-semibold text-sm transition-all ${
                  tier.highlight
                    ? 'bg-white text-blue-600 hover:bg-blue-50'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {tier.cta}
              </Link>
            ) : (
              <button
                disabled
                className={`block w-full text-center py-3 rounded-xl font-semibold text-sm cursor-not-allowed ${
                  tier.highlight
                    ? 'bg-blue-500/50 text-blue-200'
                    : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-500'
                }`}
              >
                {tier.cta}
              </button>
            )}
          </div>
        ))}
      </div>

      <p className="text-center text-sm text-zinc-400 dark:text-zinc-500 mb-20">
        Payments integration: Razorpay / Stripe coming soon.
      </p>

      {/* What SecCheck checks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">What SecCheck checks</h2>
          <ul className="space-y-3">
            {checks.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-zinc-600 dark:text-zinc-300">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">What it does not do</h2>
          <ul className="space-y-3">
            {notChecked.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-500 dark:text-red-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                <span className="text-zinc-600 dark:text-zinc-300">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-zinc-100 dark:bg-zinc-900 rounded-3xl p-8 text-center">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-3">Disclaimer</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          SecCheck performs passive, non-invasive security scans only. It does not test for exploits,
          inject payloads, or attempt to penetrate systems. Results are informational and should not
          be considered a comprehensive security audit. Always consult a qualified security professional
          for thorough assessments.
        </p>
      </div>
    </div>
  );
}
