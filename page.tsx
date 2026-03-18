"use client"

import Link from "next/link"
import { useState } from "react"
import {
  TrendingUp, Shield, Zap, Users, DollarSign,
  CheckCircle, ArrowRight, BarChart2, Globe, Star, Menu, X,
} from "lucide-react"

const stats = [
  { value: "$50M+",   label: "Payouts Made" },
  { value: "12,000+", label: "Funded Traders" },
  { value: "98%",     label: "Satisfaction Rate" },
  { value: "$200K",   label: "Max Funding" },
]

const challengeTypes = [
  {
    type: "instant",
    label: "Instant Funding",
    badge: "No Evaluation",
    badgeClass: "bg-yellow-400/15 text-yellow-400",
    borderClass: "border-yellow-400/30 hover:border-yellow-400/60 bg-[oklch(0.19_0.015_240)]",
    startingPrice: "$149",
    highlights: [
      "Skip evaluation entirely",
      "Funded account immediately",
      "5% daily drawdown",
      "10% max drawdown",
      "Up to 90% profit split",
      "Unlimited trading days",
    ],
    popular: false,
  },
  {
    type: "one-step",
    label: "1-Step Challenge",
    badge: "Most Popular",
    badgeClass: "bg-green-500/15 text-green-400",
    borderClass: "border-green-500/50 bg-green-500/5",
    startingPrice: "$99",
    highlights: [
      "One evaluation phase",
      "10% profit target",
      "5% daily drawdown",
      "10% max drawdown",
      "Up to 90% profit split",
      "Unlimited trading days",
    ],
    popular: true,
  },
  {
    type: "two-step",
    label: "2-Step Challenge",
    badge: "Best Value",
    badgeClass: "bg-blue-400/15 text-blue-400",
    borderClass: "border-blue-400/30 hover:border-blue-400/60 bg-[oklch(0.19_0.015_240)]",
    startingPrice: "$79",
    highlights: [
      "Two evaluation phases",
      "Phase 1: 8% target",
      "Phase 2: 5% target",
      "5% daily drawdown",
      "Up to 90% profit split",
      "Unlimited trading days",
    ],
    popular: false,
  },
]

const steps = [
  { num: "01", title: "Choose Your Account",  desc: "Select an account size from $10K to $200K that matches your trading style and goals." },
  { num: "02", title: "Pass the Evaluation",  desc: "Hit the profit target while respecting daily and maximum drawdown limits." },
  { num: "03", title: "Get Funded",           desc: "Once you pass, receive a funded account and start trading with real capital." },
  { num: "04", title: "Withdraw Profits",     desc: "Keep up to 80% of your profits. Request payouts bi-weekly with no limits." },
]

const features = [
  { icon: Shield,   title: "Transparent Rules",    desc: "Simple, clear rules. No hidden fees, no traps — just a fair evaluation process." },
  { icon: Zap,      title: "Fast Payouts",          desc: "Receive your profits within 24 hours of request. Bank transfer or crypto." },
  { icon: BarChart2,title: "Real-Time Dashboard",   desc: "Track your progress, trades, and drawdown in a live trading dashboard." },
  { icon: Globe,    title: "All Instruments",       desc: "Trade Forex, indices, commodities, and crypto with tight spreads." },
  { icon: Users,    title: "Trader Community",      desc: "Join thousands of funded traders in our exclusive community and Discord." },
  { icon: DollarSign,title:"80% Profit Split",      desc: "Keep the vast majority of what you earn. Scale up as you prove consistency." },
]

const testimonials = [
  { name: "James R.",  role: "Forex Trader",   text: "Passed the $50K challenge in 18 days. Clean platform, instant payouts. Best prop firm I have traded with.", stars: 5 },
  { name: "Amara K.",  role: "Indices Trader", text: "The rules are straightforward and the dashboard makes it easy to track my drawdown in real time.", stars: 5 },
  { name: "Tyler M.",  role: "Crypto Trader",  text: "Received my first $3,200 payout within 24 hours. Traders Club is the real deal.", stars: 5 },
]

const navLinks = [
  { href: "/",          label: "Home" },
  { href: "/challenge", label: "Challenges" },
  { href: "/trade",     label: "Terminal" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/contact",   label: "Support" },
]

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen" style={{ background: "oklch(0.10 0.01 240)", color: "oklch(0.96 0 0)" }}>

      {/* ── Navbar ── */}
      <header style={{ background: "oklch(0.10 0.01 240 / 0.95)", borderBottom: "1px solid oklch(0.22 0.015 240)" }}
        className="fixed inset-x-0 top-0 z-50 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md" style={{ background: "oklch(0.72 0.19 142)" }}>
              <TrendingUp className="h-4 w-4" style={{ color: "oklch(0.10 0.01 240)" }} strokeWidth={2.5} />
            </div>
            <span className="text-base font-bold">
              Traders<span style={{ color: "oklch(0.72 0.19 142)" }}>Club</span>
            </span>
          </Link>

          <nav className="hidden gap-6 md:flex">
            {navLinks.map(l => (
              <Link key={l.href} href={l.href}
                className="text-sm font-medium transition-colors"
                style={{ color: "oklch(0.55 0.01 240)" }}
                onMouseEnter={e => (e.currentTarget.style.color = "oklch(0.72 0.19 142)")}
                onMouseLeave={e => (e.currentTarget.style.color = "oklch(0.55 0.01 240)")}
              >{l.label}</Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link href="/login" className="text-sm transition-colors" style={{ color: "oklch(0.55 0.01 240)" }}>Login</Link>
            <Link href="/register" className="rounded-md px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ background: "oklch(0.72 0.19 142)", color: "oklch(0.10 0.01 240)" }}>
              Get Funded
            </Link>
          </div>

          <button onClick={() => setMenuOpen(v => !v)} className="rounded-md p-2 md:hidden"
            style={{ color: "oklch(0.55 0.01 240)" }} aria-label="Toggle menu">
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <div style={{ background: "oklch(0.10 0.01 240)", borderTop: "1px solid oklch(0.22 0.015 240)" }}
            className="px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-3">
              {navLinks.map(l => (
                <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium" style={{ color: "oklch(0.55 0.01 240)" }}>
                  {l.label}
                </Link>
              ))}
              <div className="mt-2 flex flex-col gap-2 pt-3" style={{ borderTop: "1px solid oklch(0.22 0.015 240)" }}>
                <Link href="/login" onClick={() => setMenuOpen(false)} className="text-sm" style={{ color: "oklch(0.55 0.01 240)" }}>Login</Link>
                <Link href="/register" onClick={() => setMenuOpen(false)}
                  className="rounded-md px-4 py-2 text-center text-sm font-semibold"
                  style={{ background: "oklch(0.72 0.19 142)", color: "oklch(0.10 0.01 240)" }}>
                  Get Funded
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
            style={{ border: "1px solid oklch(0.72 0.19 142 / 0.3)", background: "oklch(0.72 0.19 142 / 0.1)" }}>
            <span className="h-2 w-2 rounded-full animate-pulse" style={{ background: "oklch(0.72 0.19 142)" }} />
            <span className="text-xs font-medium" style={{ color: "oklch(0.72 0.19 142)" }}>12,000+ funded traders worldwide</span>
          </div>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Get Funded Up to{" "}
            <span style={{ color: "oklch(0.72 0.19 142)" }}>$200,000</span>
            <br />Trade With Our Capital
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed sm:text-lg" style={{ color: "oklch(0.55 0.01 240)" }}>
            Prove your trading skills, pass our evaluation challenge, and receive a fully funded account.
            Keep up to 80% of every dollar you earn — no personal risk required.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/challenge"
              className="flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ background: "oklch(0.72 0.19 142)", color: "oklch(0.10 0.01 240)" }}>
              Start a Challenge <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/dashboard"
              className="flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-colors"
              style={{ border: "1px solid oklch(0.22 0.015 240)", color: "oklch(0.96 0 0)" }}>
              View Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section style={{ borderTop: "1px solid oklch(0.22 0.015 240)", borderBottom: "1px solid oklch(0.22 0.015 240)", background: "oklch(0.14 0.01 240)" }}>
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map(s => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-extrabold sm:text-3xl" style={{ color: "oklch(0.72 0.19 142)" }}>{s.value}</p>
                <p className="mt-1 text-sm" style={{ color: "oklch(0.55 0.01 240)" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.19 142)" }}>Process</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">How It Works</h2>
            <p className="mt-3 text-sm" style={{ color: "oklch(0.55 0.01 240)" }}>Four simple steps to get funded and start earning.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(step => (
              <div key={step.num} className="rounded-xl p-6"
                style={{ border: "1px solid oklch(0.22 0.015 240)", background: "oklch(0.14 0.01 240)" }}>
                <span className="text-3xl font-black" style={{ color: "oklch(0.72 0.19 142 / 0.2)" }}>{step.num}</span>
                <h3 className="mt-3 text-base font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "oklch(0.55 0.01 240)" }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Challenge Cards ── */}
      <section className="py-20" style={{ background: "oklch(0.14 0.01 240)" }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.19 142)" }}>Funding Paths</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Three Ways to Get Funded</h2>
            <p className="mt-3 text-sm" style={{ color: "oklch(0.55 0.01 240)" }}>From $10K to $200K. One-time fee. No monthly subscriptions.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {challengeTypes.map(c => (
              <div key={c.type} className="relative rounded-xl p-7 flex flex-col gap-5"
                style={{
                  border: c.popular ? "1px solid oklch(0.72 0.19 142 / 0.5)" : "1px solid oklch(0.22 0.015 240)",
                  background: c.popular ? "oklch(0.72 0.19 142 / 0.05)" : "oklch(0.19 0.015 240)",
                }}>
                {c.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="rounded-full px-3 py-1 text-xs font-bold"
                      style={{ background: "oklch(0.72 0.19 142)", color: "oklch(0.10 0.01 240)" }}>
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="flex items-start justify-between">
                  <div>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${c.badgeClass}`}>{c.badge}</span>
                    <h3 className="mt-2 text-xl font-extrabold">{c.label}</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-xs" style={{ color: "oklch(0.55 0.01 240)" }}>From</p>
                    <p className="text-2xl font-black" style={{ color: "oklch(0.72 0.19 142)" }}>{c.startingPrice}</p>
                  </div>
                </div>
                <ul className="flex flex-col gap-2.5">
                  {c.highlights.map(h => (
                    <li key={h} className="flex items-center gap-2.5 text-sm">
                      <CheckCircle className="h-4 w-4 shrink-0" style={{ color: "oklch(0.72 0.19 142)" }} />
                      <span style={{ color: "oklch(0.55 0.01 240)" }}>{h}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/challenge"
                  className="mt-auto rounded-lg py-3 text-center text-sm font-bold transition-opacity hover:opacity-90"
                  style={c.popular
                    ? { background: "oklch(0.72 0.19 142)", color: "oklch(0.10 0.01 240)" }
                    : { border: "1px solid oklch(0.22 0.015 240)", color: "oklch(0.96 0 0)" }
                  }>
                  Choose a Challenge
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.19 142)" }}>Why Us</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Built for Serious Traders</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(f => (
              <div key={f.title} className="rounded-xl p-6"
                style={{ border: "1px solid oklch(0.22 0.015 240)", background: "oklch(0.14 0.01 240)" }}>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg mb-4"
                  style={{ background: "oklch(0.72 0.19 142 / 0.15)" }}>
                  <f.icon className="h-5 w-5" style={{ color: "oklch(0.72 0.19 142)" }} />
                </div>
                <h3 className="text-base font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "oklch(0.55 0.01 240)" }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20" style={{ background: "oklch(0.14 0.01 240)" }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.19 142)" }}>Testimonials</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">What Our Traders Say</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map(t => (
              <div key={t.name} className="rounded-xl p-6 flex flex-col gap-4"
                style={{ border: "1px solid oklch(0.22 0.015 240)", background: "oklch(0.19 0.015 240)" }}>
                <div className="flex gap-1">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} className="h-4 w-4" style={{ color: "oklch(0.72 0.19 142)", fill: "oklch(0.72 0.19 142)" }} />
                  ))}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "oklch(0.55 0.01 240)" }}>&ldquo;{t.text}&rdquo;</p>
                <div className="mt-auto">
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs" style={{ color: "oklch(0.55 0.01 240)" }}>{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="rounded-2xl p-10"
            style={{ border: "1px solid oklch(0.72 0.19 142 / 0.3)", background: "oklch(0.72 0.19 142 / 0.07)" }}>
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Ready to Trade With{" "}
              <span style={{ color: "oklch(0.72 0.19 142)" }}>Our Capital?</span>
            </h2>
            <p className="mt-4 text-sm" style={{ color: "oklch(0.55 0.01 240)" }}>
              Join thousands of funded traders. Start your challenge today — all skill levels welcome.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/register"
                className="flex items-center gap-2 rounded-lg px-8 py-3 text-sm font-bold transition-opacity hover:opacity-90"
                style={{ background: "oklch(0.72 0.19 142)", color: "oklch(0.10 0.01 240)" }}>
                Create Free Account <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/challenge"
                className="flex items-center gap-2 rounded-lg px-8 py-3 text-sm font-semibold transition-colors"
                style={{ border: "1px solid oklch(0.22 0.015 240)", color: "oklch(0.96 0 0)" }}>
                View Challenges
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ borderTop: "1px solid oklch(0.22 0.015 240)", background: "oklch(0.10 0.01 240)" }}>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="col-span-1 sm:col-span-2 lg:col-span-1">
              <Link href="/" className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-md" style={{ background: "oklch(0.72 0.19 142)" }}>
                  <TrendingUp className="h-5 w-5" style={{ color: "oklch(0.10 0.01 240)" }} strokeWidth={2.5} />
                </div>
                <span className="text-lg font-bold">Traders<span style={{ color: "oklch(0.72 0.19 142)" }}>Club</span></span>
              </Link>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "oklch(0.55 0.01 240)" }}>
                The premier prop trading firm. Pass our evaluation and trade with up to $200,000 in funded capital.
              </p>
            </div>
            {[
              { title: "Product", items: ["Challenges","Pricing","Rules","Payout Policy"] },
              { title: "Company", items: ["About Us","Blog","Careers","Contact"] },
              { title: "Legal",   items: ["Privacy Policy","Terms of Service","Risk Disclosure","Cookie Policy"] },
            ].map(col => (
              <div key={col.title}>
                <h3 className="mb-3 text-sm font-semibold">{col.title}</h3>
                <ul className="flex flex-col gap-2">
                  {col.items.map(item => (
                    <li key={item}>
                      <Link href="#" className="text-sm transition-colors" style={{ color: "oklch(0.55 0.01 240)" }}>{item}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-center justify-between gap-4 pt-8 sm:flex-row"
            style={{ borderTop: "1px solid oklch(0.22 0.015 240)" }}>
            <p className="text-xs" style={{ color: "oklch(0.55 0.01 240)" }}>
              &copy; {new Date().getFullYear()} Traders Club Funding. All rights reserved.
            </p>
            <p className="text-xs" style={{ color: "oklch(0.55 0.01 240)" }}>
              Trading involves substantial risk. Past performance is not indicative of future results.
            </p>
          </div>
        </div>
      </footer>

    </div>
  )
}
