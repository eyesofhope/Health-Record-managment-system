import React from 'react';

const features = [
  {
    title: 'Modern EHR Platform',
    description: 'A secure, cloud-based Electronic Health Record system for clinics and enterprises.',
    icon: (
      <svg className="w-8 h-8 text-clinical" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
    ),
  },
  {
    title: 'Advanced Security',
    description: 'HIPAA-compliant, end-to-end encrypted, and robust audit logging for peace of mind.',
    icon: (
      <svg className="w-8 h-8 text-navy" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
    ),
  },
  {
    title: 'Intuitive UI',
    description: 'Beautiful, accessible, and lightning-fast interface for clinicians and staff.',
    icon: (
      <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 8h8v8H8z"/></svg>
    ),
  },
  {
    title: 'Seamless Integrations',
    description: 'Connect with labs, pharmacies, and billing systems via secure APIs.',
    icon: (
      <svg className="w-8 h-8 text-warning" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M7 7h10v10H7z"/><path d="M17 7l-7 10"/></svg>
    ),
  },
];

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="px-8 py-6 flex items-center justify-between border-b border-border bg-white">
        <div className="flex items-center gap-2">
          <svg className="w-8 h-8 text-clinical" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
          <span className="text-2xl font-bold text-navy tracking-tight">EHR Cloud</span>
        </div>
        <nav className="flex gap-6 text-slate-700 font-semibold">
          <a href="#features" className="hover:text-clinical transition">Features</a>
          <a href="#pricing" className="hover:text-clinical transition">Pricing</a>
          <a href="#contact" className="hover:text-clinical transition">Contact</a>
        </nav>
        <a href="/login" className="bg-clinical text-white px-5 py-2 rounded-lg font-semibold shadow hover:bg-navy transition">Sign In</a>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-16">
        <h1 className="text-5xl font-extrabold text-navy mb-4 leading-tight">Modern, Secure EHR for the Cloud Era</h1>
        <p className="text-xl text-slate-600 mb-8 max-w-2xl">Empower your clinic with a next-generation Electronic Health Record platform. Fast, secure, and designed for clinical excellence.</p>
        <a href="#contact" className="bg-clinical text-white px-8 py-4 rounded-xl text-lg font-bold shadow-lg hover:bg-navy transition mb-12">Request a Demo</a>
        <section id="features" className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {features.map((f, i) => (
            <div key={i} className="bg-white rounded-2xl shadow p-8 flex flex-col items-center border border-border">
              {f.icon}
              <h3 className="text-xl font-bold text-navy mt-4 mb-2">{f.title}</h3>
              <p className="text-slate-600">{f.description}</p>
            </div>
          ))}
        </section>
        <section id="pricing" className="w-full max-w-3xl mb-20">
          <h2 className="text-3xl font-bold text-navy mb-6">Simple, Transparent Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow p-8 border border-border flex flex-col items-center">
              <div className="text-4xl font-bold text-clinical mb-2">$99</div>
              <div className="text-slate-600 mb-4">per provider/month</div>
              <ul className="text-slate-500 text-sm mb-6 list-disc list-inside">
                <li>Unlimited patients</li>
                <li>All core features</li>
                <li>Email support</li>
              </ul>
              <a href="#contact" className="bg-clinical text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-navy transition">Start Free Trial</a>
            </div>
            <div className="bg-white rounded-2xl shadow p-8 border-2 border-clinical flex flex-col items-center scale-105">
              <div className="text-4xl font-bold text-clinical mb-2">$199</div>
              <div className="text-slate-600 mb-4">per provider/month (Pro)</div>
              <ul className="text-slate-500 text-sm mb-6 list-disc list-inside">
                <li>Everything in Basic</li>
                <li>Priority support</li>
                <li>Custom integrations</li>
                <li>Advanced analytics</li>
              </ul>
              <a href="#contact" className="bg-clinical text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-navy transition">Start Free Trial</a>
            </div>
            <div className="bg-white rounded-2xl shadow p-8 border border-border flex flex-col items-center">
              <div className="text-4xl font-bold text-clinical mb-2">Custom</div>
              <div className="text-slate-600 mb-4">Enterprise</div>
              <ul className="text-slate-500 text-sm mb-6 list-disc list-inside">
                <li>All Pro features</li>
                <li>Dedicated support</li>
                <li>On-premise option</li>
                <li>Custom SLAs</li>
              </ul>
              <a href="#contact" className="bg-clinical text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-navy transition">Contact Sales</a>
            </div>
          </div>
        </section>
        <section id="contact" className="w-full max-w-xl mb-10">
          <h2 className="text-3xl font-bold text-navy mb-6">Contact Us</h2>
          <form className="bg-white rounded-2xl shadow p-8 border border-border flex flex-col gap-4">
            <input className="border border-border rounded-lg px-4 py-2" placeholder="Your Name" required />
            <input className="border border-border rounded-lg px-4 py-2" placeholder="Your Email" type="email" required />
            <textarea className="border border-border rounded-lg px-4 py-2" placeholder="How can we help you?" rows={4} required />
            <button type="submit" className="bg-clinical text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-navy transition">Send Message</button>
          </form>
        </section>
      </main>
      <footer className="text-slate-500 text-sm text-center py-6 border-t border-border bg-white">&copy; {new Date().getFullYear()} EHR Cloud. All rights reserved.</footer>
    </div>
  );
};

export default LandingPage;
