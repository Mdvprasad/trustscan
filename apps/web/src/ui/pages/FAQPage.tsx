import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'What does SecCheck scan for?',
    answer:
      'SecCheck runs 14 automated checks including HTTPS enforcement, security headers (CSP, HSTS, X-Frame-Options), server information leaks, cookie security, mixed content, redirect chains, DNS configuration, and more. All checks are passive and non-invasive.',
  },
  {
    question: 'Is the scanning safe? Will it harm my website?',
    answer:
      'Yes, scanning is completely safe. SecCheck only performs passive checks by sending standard HTTP requests and analyzing the response. No payloads, injections, or destructive operations are performed.',
  },
  {
    question: 'What does "Blocked by bot protection" mean?',
    answer:
      'Some websites use services like Cloudflare to block automated requests. When this happens, SecCheck cannot fully analyze the site\'s headers and may return partial results. The scan quality badge will show "Blocked" and the score is capped accordingly.',
  },
  {
    question: 'How is the security score calculated?',
    answer:
      'Each check starts from a perfect score of 100. Points are deducted based on issues found: HIGH severity issues deduct more points than MEDIUM or LOW. If bot protection blocks the scan, the maximum score is capped at 85.',
  },
  {
    question: 'Can I scan any website?',
    answer:
      'You can scan any publicly accessible website. Internal/private IP addresses (e.g. 127.0.0.1, 192.168.x.x, 10.x.x.x) are blocked for security. The URL must be reachable from the public internet.',
  },
  {
    question: 'How long are scan results stored?',
    answer:
      'Scan results are stored in the database and accessible via their unique scan ID. You can share results using the scan link or download a PDF report at any time.',
  },
  {
    question: 'Will there be paid plans?',
    answer:
      'Yes. Pro and Agency plans are coming soon with features like scheduled scans, email alerts, multi-domain dashboards, team access, and white-label reports. Payments will be handled via Razorpay and Stripe.',
  },
  {
    question: 'Is my data private?',
    answer:
      'Scan results are accessible only via the unique scan ID. There is no user authentication at this time, so anyone with the scan ID can view results. Do not scan sensitive internal URLs.',
  },
];

export function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight mb-4">
          Frequently Asked Questions
        </h1>
        <p className="text-lg text-zinc-500 dark:text-zinc-400">
          Everything you need to know about SecCheck.
        </p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden"
          >
            <button
              onClick={() => toggle(index)}
              className="w-full flex items-center justify-between px-6 py-5 text-left"
            >
              <span className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm pr-4">
                {faq.question}
              </span>
              <svg
                className={`w-5 h-5 flex-shrink-0 text-zinc-400 transition-transform duration-200 ${
                  openIndex === index ? 'rotate-180' : ''
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {openIndex === index && (
              <div className="px-6 pb-5">
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
