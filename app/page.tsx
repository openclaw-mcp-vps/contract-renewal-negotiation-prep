export default function Home() {
  const faqs = [
    {
      q: "What data do I need to get started?",
      a: "Upload your existing SaaS contracts (PDF or text) and optionally connect integrations like Slack, Salesforce, or Google Workspace. We analyze usage patterns and benchmark against current market rates."
    },
    {
      q: "How does the AI generate negotiation talking points?",
      a: "Our AI cross-references your actual usage data, identifies underutilized features, compares your pricing against market benchmarks, and surfaces leverage points you can use in renewal conversations."
    },
    {
      q: "Is my contract data kept private?",
      a: "Yes. Your uploaded contracts and usage data are encrypted at rest and in transit, never shared with third parties, and deleted upon request. We are SOC 2 compliant."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          SaaS Management
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Stop Overpaying for SaaS.<br />
          <span className="text-[#58a6ff]">Negotiate from Data, Not Gut Feel.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          RenewalReady analyzes your SaaS usage, benchmarks market pricing, and uses AI to generate
          contract negotiation talking points — so you walk into every renewal ready to win.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-8 py-4 rounded-lg transition-colors duration-200"
        >
          Start Saving — $13/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No credit card required to explore.</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { stat: "23%", label: "Average SaaS cost reduction reported by users" },
            { stat: "< 5 min", label: "Time to generate your first negotiation report" },
            { stat: "50+ SaaS", label: "Integrations supported out of the box" }
          ].map((item) => (
            <div key={item.stat} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="text-3xl font-bold text-[#58a6ff] mb-2">{item.stat}</div>
              <div className="text-sm text-[#8b949e]">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <div className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$13<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need to negotiate smarter renewals</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited contract uploads",
              "AI-generated negotiation reports",
              "Market pricing benchmarks",
              "Usage analytics dashboard",
              "50+ SaaS integrations",
              "Email renewal reminders",
              "Priority support"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-200"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} RenewalReady. Built for procurement teams who mean business.
      </footer>
    </main>
  );
}
