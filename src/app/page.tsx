"use client";

import { useState } from "react";

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* ===== NAVBAR ===== */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0f]/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🤖</span>
              <span className="text-xl font-bold gradient-text">EbooksResellerPro</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-sm text-gray-400 hover:text-amber-400 transition-colors">Features</a>
              <a href="#products" className="text-sm text-gray-400 hover:text-amber-400 transition-colors">Products</a>
              <a href="#testimonials" className="text-sm text-gray-400 hover:text-amber-400 transition-colors">Testimonials</a>
              <a href="#faq" className="text-sm text-gray-400 hover:text-amber-400 transition-colors">FAQ</a>
              <a href="#contact" className="btn-primary text-sm !py-2 !px-5">Mag-Enroll Na</a>
            </div>
            <a href="#products" className="md:hidden btn-primary text-sm !py-2 !px-4">Enroll</a>
          </div>
        </div>
      </nav>

      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-amber-500/5 via-transparent to-cyan-500/5 rounded-full blur-3xl" />
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse-glow" />
              <span className="text-amber-400 text-sm font-medium">Bagong Opportunity sa AI!</span>
            </div>
          </div>

          <h1 className="animate-fade-in text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            <span className="gradient-text">AI para sa Pilipino</span>
            <br />
            <span className="text-white">Kumita gamit ang AI Tools</span>
          </h1>

          <p className="animate-fade-in-delay-1 text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
            Matuto ng Prompt Engineering, AI Content Creation, Automation at Freelancing — 
            kahit walang experience, kaya mong kumita gamit ang AI!
          </p>

          <div className="animate-fade-in-delay-2 flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href="#products" className="btn-primary text-lg">
              ✨ Simulan Na — PHP 99 lang!
            </a>
            <a href="#features" className="btn-secondary text-lg">
              Alamin Paano ➜
            </a>
          </div>

          {/* Stats */}
          <div className="animate-fade-in-delay-3 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {[
              { num: "500+", label: "Students Enrolled" },
              { num: "95%", label: "Positive Feedback" },
              { num: "PHP 5K+", label: "Avg. Monthly Earnings" },
              { num: "24/7", label: "Support Available" },
            ].map((stat, i) => (
              <div key={i} className="text-center p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="text-2xl sm:text-3xl font-bold gradient-text">{stat.num}</div>
                <div className="text-xs sm:text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section id="features" className="section-bg py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ano ang <span className="gradient-text">Matututunan Mo</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              4 na in-demand AI skills na pwedeng pagkakitaan — simula sa basics hanggang sa advanced techniques
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "🎯",
                title: "Prompt Engineering",
                desc: "Matuto gumawa ng effective prompts para makuha ang best results mula sa ChatGPT, Claude at iba pang AI tools.",
                tags: ["ChatGPT", "Claude", "Gemini"],
              },
              {
                icon: "✍️",
                title: "AI Content Creation",
                desc: "Gumawa ng articles, social media posts, videos at graphics gamit ang AI — mas mabilis at mas madami!",
                tags: ["Blog Posts", "Social Media", "Graphics"],
              },
              {
                icon: "⚡",
                title: "AI Automation",
                desc: "I-automate ang tasks, customer service, email marketing at iba pang repetitive work gamit ang AI.",
                tags: ["Zapier", "Chatbots", "Workflows"],
              },
              {
                icon: "💼",
                title: "AI Freelancing",
                desc: "Paano kumita bilang AI freelancer sa Upwork, Fiverr at OnlineJobs.ph — kahit newbie ka lang.",
                tags: ["Upwork", "Fiverr", "OnlineJobs"],
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="card-hover p-6 rounded-2xl bg-[#13131a] border border-[#1e1e2a]"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{feature.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {feature.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="text-xs bg-amber-500/10 text-amber-400 px-2.5 py-1 rounded-full border border-amber-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRODUCTS SECTION ===== */}
      <section id="products" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Piliin ang <span className="gradient-text">Ayon sa Budget Mo</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Abot-kayang presyo para sa lahat. Payment via GCash (manual process).
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Starter - eBook */}
            <div className="card-hover p-8 rounded-2xl bg-[#13131a] border border-[#1e1e2a] flex flex-col">
              <div className="text-4xl mb-4">📘</div>
              <h3 className="text-xl font-bold mb-2 text-white">AI Starter eBook</h3>
              <p className="text-gray-400 text-sm mb-4">Complete guide to getting started with AI tools — panimula sa AI para kumita online.</p>
              <div className="text-3xl font-bold mb-1 gradient-text">PHP 199</div>
              <p className="text-gray-500 text-xs mb-6">One-time payment, lifetime access</p>
              <ul className="space-y-2 mb-8 flex-1">
                {["50+ pages ng AI tips", "Prompt templates included", "Beginner-friendly Taglish", "Downloadable PDF"].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                    <span className="text-amber-500 mt-0.5">✓</span> {item}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="btn-primary w-full text-center text-sm">Order Now — GCash</a>
            </div>

            {/* Popular - Video Course */}
            <div className="card-hover p-8 rounded-2xl bg-gradient-to-b from-amber-500/5 to-[#13131a] border border-amber-500/30 relative flex flex-col animate-pulse-glow">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-black text-xs font-bold px-4 py-1 rounded-full">
                ⭐ POPULAR
              </div>
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-xl font-bold mb-2 text-white">AI Mastery Video Course</h3>
              <p className="text-gray-400 text-sm mb-4">Full video course — lahat ng modules, step-by-step tutorials at real projects.</p>
              <div className="text-3xl font-bold mb-1 gradient-text">PHP 999</div>
              <p className="text-gray-500 text-xs mb-6">One-time payment, lifetime access</p>
              <ul className="space-y-2 mb-8 flex-1">
                {["20+ video lessons", "4 modules (all skills)", "Real-world projects", "Certificate of Completion", "Community access"].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                    <span className="text-amber-500 mt-0.5">✓</span> {item}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="btn-primary w-full text-center text-sm">Enroll Now — GCash</a>
            </div>

            {/* Monthly Membership */}
            <div className="card-hover p-8 rounded-2xl bg-[#13131a] border border-[#1e1e2a] flex flex-col">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-bold mb-2 text-white">AI Pro Membership</h3>
              <p className="text-gray-400 text-sm mb-4">Monthly subscription — updated content, live sessions at ongoing support.</p>
              <div className="text-3xl font-bold mb-1 gradient-text">PHP 99/mo</div>
              <p className="text-gray-500 text-xs mb-6">Monthly subscription, cancel anytime</p>
              <ul className="space-y-2 mb-8 flex-1">
                {["Weekly live tutorials", "New content every month", "1-on-1 mentorship", "Job leads & opportunities", "Priority support"].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                    <span className="text-amber-500 mt-0.5">✓</span> {item}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="btn-secondary w-full text-center text-sm">Subscribe — GCash</a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS SECTION ===== */}
      <section id="testimonials" className="section-bg py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ano ang <span className="gradient-text">Sabi ng Iba</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Mga Pinoy na kumikita na gamit ang AI — salamat sa aming courses
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                name: "Maria Santos",
                loc: "Manila",
                avatar: "👩",
                text: "Dati akong VA, ngayon nag-a-automate na ako ng tasks gamit AI. Dami kong natutunan dito! Dalawa na clients ko ngayon.",
                rating: 5,
              },
              {
                name: "Juan Dela Cruz",
                loc: "Cebu",
                avatar: "👨",
                text: "Akala ko mahirap ang AI pero dahil dito, na-master ko prompt engineering. Kumikita na ako ng extra 10k per month!",
                rating: 5,
              },
              {
                name: "Ana Gonzales",
                loc: "Davao",
                avatar: "👩‍💼",
                text: "Best investment ko yung Video Course. Step-by-step at madaling sundan. Kahit busy mom, kaya mag-aral sa sariling pace.",
                rating: 5,
              },
            ].map((t, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-[#13131a] border border-[#1e1e2a]"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{t.avatar}</span>
                  <div>
                    <div className="font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.loc}</div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-3">"{t.text}"</p>
                <div className="text-amber-400 text-sm">
                  {"★".repeat(t.rating)}{"☆".repeat(5 - t.rating)}
                </div>
              </div>
            ))}
          </div>

          {/* Placeholder for future testimonials */}
          <div className="text-center mt-8">
            <p className="text-gray-500 text-xs">
              More testimonials coming soon. {">"}_ I-share mo rin ang iyong experience!
            </p>
          </div>
        </div>
      </section>

      {/* ===== FAQ SECTION ===== */}
      <section id="faq" className="py-20 sm:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </div>

          <div className="space-y-3">
            {[
              {
                q: "Baguhan lang ako sa AI. Maa-applicant ba ito sa akin?",
                a: "Oo naman! Designed ang courses namin for beginners. Hindi mo kailangan ng technical background — ituturo namin lahat simula sa zero hanggang sa kaya mo nang kumita gamit ang AI.",
              },
              {
                q: "Paano magbayad? Pwede ba GCash?",
                a: "Oo, GCash ang payment method namin. After mo mag-order, send mo lang ang payment sa GCash number namin at i-text ang proof of payment. I-e-email namin agad ang access mo within 24 hours.",
              },
              {
                q: "May certificate ba after ng course?",
                a: "Yes! May Certificate of Completion ang Video Course at Pro Membership. Pwedeng ilagay sa resume mo o LinkedIn profile.",
              },
              {
                q: "Pwede bang balikan ang lessons?",
                a: "Oo, lifetime access ang eBook at Video Course. Sa Pro Membership, hanggat active ang subscription mo, may access ka sa lahat ng content including updates.",
              },
              {
                q: "Gaano katagal bago ako kumita gamit ang AI?",
                a: "Depende sa effort mo. May mga students na kumikita after 2-3 weeks ng pag-aaral. Sa Video Course at Pro Membership, may dedicated modules on freelancing at job hunting para mas mabilis kang makapagsimula.",
              },
              {
                q: "May refund policy ba?",
                a: "Yes, 7-day money-back guarantee sa Video Course kung hindi satisfied. I-email lang kami within 7 days ng purchase para sa refund process. Ang eBook at Membership ay non-refundable.",
              },
              {
                q: "Magkano ang ibabayad ko for the membership every month?",
                a: "PHP 99 lang per month. Walang hidden fees. Pwede kang mag-cancel anytime — walang penalty.",
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="rounded-xl bg-[#13131a] border border-[#1e1e2a] overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(i)}
                  className="w-full flex items-center justify-between p-5 text-left text-white font-medium hover:text-amber-400 transition-colors"
                >
                  <span className="pr-4 text-sm sm:text-base">{faq.q}</span>
                  <span
                    className={`text-amber-500 text-xl flex-shrink-0 transition-transform duration-300 ${
                      openFaq === i ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === i ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">{faq.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT / CTA SECTION ===== */}
      <section id="contact" className="section-bg py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="animate-fade-in">
            <div className="text-5xl mb-6">📩</div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready na ba <span className="gradient-text">Kumita gamit ang AI</span>?
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto mb-8">
              I-click ang button sa baba para mag-order. I-send namin ang instructions sa email mo.
            </p>
          </div>

          <div className="animate-fade-in-delay-1 max-w-md mx-auto bg-[#13131a] border border-[#1e1e2a] rounded-2xl p-6 sm:p-8">
            <h3 className="text-lg font-semibold mb-4 text-white">📋 Order Form</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                placeholder="Your Full Name"
                className="w-full px-4 py-3 rounded-xl bg-[#0a0a0f] border border-[#1e1e2a] text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/50 transition-colors text-sm"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 rounded-xl bg-[#0a0a0f] border border-[#1e1e2a] text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/50 transition-colors text-sm"
              />
              <select className="w-full px-4 py-3 rounded-xl bg-[#0a0a0f] border border-[#1e1e2a] text-gray-400 focus:outline-none focus:border-amber-500/50 transition-colors text-sm">
                <option value="">Select Product</option>
                <option value="ebook">📘 AI Starter eBook — PHP 199</option>
                <option value="video">🎓 AI Mastery Video Course — PHP 999</option>
                <option value="membership">🚀 AI Pro Membership — PHP 99/mo</option>
              </select>
              <textarea
                placeholder="Message (optional)"
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-[#0a0a0f] border border-[#1e1e2a] text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/50 transition-colors text-sm"
              />
              <button type="submit" className="btn-primary w-full text-sm">
                ✨ Send Order — Check GCash Payment Info
              </button>
            </form>

            {/* QueQ Chat Placeholder */}
            <div className="mt-6 pt-6 border-t border-[#1e1e2a]">
              <p className="text-xs text-gray-500 mb-3">💬 Need help? QueQ chatbot coming soon!</p>
              <div className="flex items-center justify-center gap-2 p-3 rounded-xl bg-amber-500/5 border border-amber-500/10">
                <span className="text-gray-500 text-xs">🤖 QueQ Chat integration — available soon</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-[#1e1e2a] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">🤖</span>
                <span className="font-bold gradient-text">EbooksResellerPro</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                Empowering Filipinos to earn with AI tools. Courses at eBooks para sa mga Pinoy na gusto kumita online.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">Quick Links</h4>
              <ul className="space-y-2">
                {["Features", "Products", "Testimonials", "FAQ"].map((link, i) => (
                  <li key={i}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="text-gray-500 hover:text-amber-400 text-sm transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* GCash Payment Info */}
            <div>
              <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">💚 Payment via GCash</h4>
              <div className="bg-[#13131a] border border-[#1e1e2a] rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-green-400 text-lg">💚</span>
                  <span className="font-semibold text-white text-sm">GCash</span>
                </div>
                <p className="text-gray-400 text-sm mb-1">Send payment to:</p>
                <p className="text-white font-mono text-sm">0917-XXX-XXXX</p>
                <p className="text-gray-500 text-xs mt-2">
                  After payment, send screenshot via email. We'll send access within 24 hours.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-[#1e1e2a] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-xs">
              © {new Date().getFullYear()} EbooksResellerPro. All rights reserved.
            </p>
            <p className="text-gray-600 text-xs">
              🇵🇭 Made for Filipinos, by Filipinos.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
