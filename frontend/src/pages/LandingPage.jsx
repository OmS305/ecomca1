import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

/* ───────────────────── static data ───────────────────── */
const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

const trustStats = [
  { value: '1,200+', label: 'Active Buyers' },
  { value: '40+', label: 'Verified Suppliers' },
  { value: '₹2.1 Cr+', label: 'Monthly GMV' },
];

const steps = [
  {
    num: 1,
    title: 'Register & Get Verified',
    desc: 'Complete GST verification, set up your account, and get approved within 24 hours.',
    icon: '📋',
  },
  {
    num: 2,
    title: 'Browse & Discover',
    desc: 'Explore an AI-powered catalog with real-time trend signals tailored to your region.',
    icon: '🔍',
  },
  {
    num: 3,
    title: 'Order with Confidence',
    desc: 'Use BNPL credit lines, enjoy tracked delivery, and pay after you sell.',
    icon: '🚀',
  },
];

const products = [
  { name: 'Bandhani Kurti Set', category: 'Ethnic Wear', price: '₹385', moq: 12, supplier: 'Riya Collections', emoji: '👗', bg: 'from-rose-400 to-pink-600' },
  { name: 'Cotton Palazzo Combo', category: 'Bottomwear', price: '₹220', moq: 24, supplier: 'Surat Fabrics', emoji: '👖', bg: 'from-sky-400 to-blue-600' },
  { name: 'Embroidered Dupatta', category: 'Accessories', price: '₹165', moq: 20, supplier: 'Jaipur Threads', emoji: '🧣', bg: 'from-amber-400 to-orange-600' },
  { name: 'Rayon Printed Saree', category: 'Sarees', price: '₹540', moq: 10, supplier: 'Mumbai Textiles', emoji: '🥻', bg: 'from-purple-400 to-violet-600' },
  { name: 'Indo-Western Top', category: 'Fusion', price: '₹310', moq: 15, supplier: 'Delhi Designs', emoji: '👚', bg: 'from-emerald-400 to-teal-600' },
  { name: 'Linen Coord Set', category: 'Western', price: '₹425', moq: 12, supplier: 'Ahmedabad Mills', emoji: '👔', bg: 'from-indigo-400 to-blue-700' },
];

const features = [
  { icon: '📈', title: 'AI Trend Forecasting', desc: 'Predict what styles will sell next season before your competitors. Our ML models analyse 50,000+ data points weekly.' },
  { icon: '💳', title: 'BNPL Credit Line', desc: 'Order now, pay in 30 / 60 / 90 days. Credit up to ₹5 Lakh for Platinum members — no collateral needed.' },
  { icon: '🏭', title: 'Regional Warehouses', desc: '6 warehouses across India ensure delivery within 48–72 hours. Delhi, Mumbai, Surat, Jaipur, Bangalore & Kolkata.' },
  { icon: '🏆', title: 'Loyalty Rewards', desc: 'Earn points on every order. Silver, Gold, and Platinum tiers with exclusive benefits and priority access.' },
];

const testimonials = [
  { quote: 'StyleStock PRO helped me discover the palazzo trend 3 weeks before my competitors. I sold out in 4 days.', name: 'Priya Mehta', role: 'Boutique Owner, Pune', initials: 'PM' },
  { quote: 'The BNPL credit line saved me during Diwali season. Ordered ₹2L stock and paid after I sold it.', name: 'Rajan Shah', role: 'Retailer, Surat', initials: 'RS' },
  { quote: "Finally a platform that understands what small boutique owners need. The trend alerts are gold.", name: 'Anita Kulkarni', role: 'Fashion Reseller, Nagpur', initials: 'AK' },
];

const pricingPlans = [
  {
    tier: 'Silver',
    price: '₹1,999',
    period: '/month',
    features: ['5 product listings', 'Basic analytics', 'Email support', 'Standard search ranking', 'Monthly trend reports'],
    popular: false,
    color: 'border-gray-200',
    badge: 'bg-gray-100 text-gray-700',
  },
  {
    tier: 'Gold',
    price: '₹4,999',
    period: '/month',
    features: ['20 product listings', 'Advanced analytics', 'Priority support', 'Featured badge on catalog', 'Weekly trend reports', 'Promoted placements'],
    popular: true,
    color: 'border-emerald-500',
    badge: 'bg-emerald-100 text-emerald-800',
  },
  {
    tier: 'Platinum',
    price: '₹9,999',
    period: '/month',
    features: ['Unlimited listings', 'Dedicated account manager', 'Featured placements', 'Custom analytics dashboard', 'Daily trend alerts', 'Priority warehouse dispatch'],
    popular: false,
    color: 'border-gray-200',
    badge: 'bg-purple-100 text-purple-700',
  },
];

const footerLinks = {
  Company: ['About', 'Careers', 'Press'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
  Support: ['Contact', 'Help Center', 'FAQs'],
};

const socials = [
  { label: 'Twitter', icon: '𝕏' },
  { label: 'Instagram', icon: '📸' },
  { label: 'LinkedIn', icon: '💼' },
];

/* ───────────────────── component ───────────────────── */
const LandingPage = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* ───── SECTION 1: NAVBAR ───── */}
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/80 shadow-lg backdrop-blur-xl border-b border-gray-100'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          {/* logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-lg font-black text-white shadow-md shadow-emerald-600/30 transition-transform group-hover:scale-110">
              S
            </span>
            <span className={`text-xl font-bold tracking-tight transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}>
              Style<span className="text-emerald-500">Stock</span>{' '}
              <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">PRO</span>
            </span>
          </Link>

          {/* desktop nav */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className={`text-sm font-medium transition-colors hover:text-emerald-500 ${
                  scrolled ? 'text-gray-600' : 'text-white/80'
                }`}
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="hidden items-center gap-3 md:flex">
            <Link
              to="/login"
              className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                scrolled
                  ? 'text-gray-700 hover:text-emerald-600'
                  : 'text-white hover:text-emerald-300'
              }`}
            >
              Login
            </Link>
            <Link
              to="/register"
              className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/30 transition-all hover:bg-emerald-700 hover:shadow-emerald-700/40 hover:-translate-y-0.5"
            >
              Start Free Trial
            </Link>
          </div>

          {/* mobile hamburger */}
          <button
            className="flex items-center md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            type="button"
          >
            <span className={`text-2xl ${scrolled ? 'text-gray-900' : 'text-white'}`}>
              {mobileOpen ? '✕' : '☰'}
            </span>
          </button>
        </div>

        {/* mobile dropdown */}
        {mobileOpen && (
          <div className="border-t border-gray-100 bg-white px-4 pb-6 pt-4 md:hidden">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="block py-3 text-sm font-medium text-gray-700 hover:text-emerald-600"
                onClick={() => setMobileOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <div className="mt-4 flex flex-col gap-3">
              <Link to="/login" className="rounded-xl border border-gray-200 px-5 py-3 text-center text-sm font-semibold text-gray-800 hover:bg-gray-50">
                Login
              </Link>
              <Link to="/register" className="rounded-xl bg-emerald-600 px-5 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-emerald-600/30 hover:bg-emerald-700">
                Start Free Trial
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* ───── SECTION 2: HERO ───── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-950 to-slate-900 pt-32 pb-20 sm:pt-40 sm:pb-28">
        {/* decorative blobs */}
        <div className="pointer-events-none absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-emerald-700/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-60 -left-40 h-[500px] w-[500px] rounded-full bg-teal-700/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="mb-6 inline-block rounded-full bg-emerald-500/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-300">
            🇮🇳 Made for Indian Wholesale
          </span>

          <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            India&rsquo;s Smartest{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
              B2B Fashion Wholesale
            </span>{' '}
            Platform
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl">
            Connect with verified suppliers, forecast trends with AI, and grow your boutique with flexible credit — all in one platform.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/catalog"
              className="group inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-8 py-4 text-base font-bold text-white shadow-xl shadow-emerald-500/30 transition-all hover:bg-emerald-400 hover:-translate-y-0.5"
            >
              Browse Catalog
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-white/25 px-8 py-4 text-base font-bold text-white backdrop-blur transition-all hover:border-white/50 hover:bg-white/10"
            >
              ▶ Watch Demo
            </button>
          </div>

          {/* trust stats */}
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-6">
            {trustStats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-5 backdrop-blur-sm">
                <p className="text-2xl font-extrabold text-white sm:text-3xl">{s.value}</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-white/50">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── SECTION 3: HOW IT WORKS ───── */}
      <section id="how-it-works" className="bg-gray-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-emerald-600">Simple Process</span>
            <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">How It Works</h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-500">Get started in 3 simple steps and begin sourcing wholesale fashion within hours.</p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s.num} className="group relative rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1">
                {/* connector line */}
                {i < steps.length - 1 && (
                  <div className="absolute -right-4 top-1/2 hidden h-0.5 w-8 bg-emerald-200 md:block" />
                )}
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-2xl transition-colors group-hover:bg-emerald-100">
                  {s.icon}
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">Step {s.num}</span>
                <h3 className="mt-2 text-lg font-bold text-gray-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── SECTION 4: FEATURED PRODUCTS ───── */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-emerald-600">Curated Catalog</span>
            <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">Featured Products</h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-500">Hand-picked wholesale collections from verified Indian suppliers.</p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <div key={p.name} className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
                {/* image placeholder */}
                <div className={`flex h-48 items-center justify-center bg-gradient-to-br ${p.bg}`}>
                  <span className="text-6xl drop-shadow-lg transition-transform group-hover:scale-110">{p.emoji}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-gray-900">{p.name}</h3>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">{p.category}</span>
                  </div>
                  <div className="mt-3 flex items-end justify-between">
                    <div>
                      <p className="text-xl font-extrabold text-emerald-600">{p.price}<span className="text-sm font-normal text-gray-400">/unit</span></p>
                      <p className="mt-0.5 text-xs text-gray-400">MOQ: {p.moq} units</p>
                    </div>
                    <p className="text-xs text-gray-400">{p.supplier}</p>
                  </div>
                  <button
                    type="button"
                    className="mt-4 w-full rounded-xl bg-gray-900 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-600"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── SECTION 5: KEY FEATURES ───── */}
      <section id="features" className="bg-gradient-to-b from-gray-50 to-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-emerald-600">Why StyleStock PRO</span>
            <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">Platform Features</h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {features.map((f) => (
              <div
                key={f.title}
                className="group rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:shadow-lg hover:border-emerald-200"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-2xl transition-colors group-hover:bg-emerald-100">
                  {f.icon}
                </span>
                <h3 className="mt-5 text-lg font-bold text-gray-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── SECTION 6: TESTIMONIALS ───── */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-emerald-600">Trusted by Buyers</span>
            <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">What Our Buyers Say</h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="flex flex-col rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:shadow-lg">
                <div className="mb-4 flex gap-1 text-emerald-500">{'★★★★★'}</div>
                <p className="flex-1 text-sm leading-relaxed text-gray-600 italic">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── SECTION 7: PRICING ───── */}
      <section id="pricing" className="bg-gray-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-emerald-600">Transparent Pricing</span>
            <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">Supplier Plans</h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-500">Choose the plan that fits your business. Upgrade or downgrade anytime.</p>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-8 md:grid-cols-3">
            {pricingPlans.map((p) => (
              <div
                key={p.tier}
                className={`relative flex flex-col rounded-2xl border-2 bg-white p-8 shadow-sm transition-all hover:shadow-xl ${p.color} ${
                  p.popular ? 'scale-105 shadow-lg' : ''
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-4 py-1 text-xs font-bold text-white shadow-md shadow-emerald-600/30">
                    Most Popular
                  </span>
                )}
                <span className={`inline-block self-start rounded-full px-3 py-1 text-xs font-semibold ${p.badge}`}>
                  {p.tier}
                </span>
                <p className="mt-5 text-4xl font-extrabold text-gray-900">
                  {p.price}<span className="text-base font-normal text-gray-400">{p.period}</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="mt-0.5 text-emerald-500">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/register"
                  className={`mt-8 block rounded-xl py-3 text-center text-sm font-bold transition-all ${
                    p.popular
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 hover:bg-emerald-700'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── CTA BANNER ───── */}
      <section className="bg-gradient-to-r from-emerald-600 to-teal-600 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Ready to grow your fashion business?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
            Join 1,200+ buyers already sourcing smarter with StyleStock PRO.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/register"
              className="rounded-2xl bg-white px-8 py-4 text-base font-bold text-emerald-700 shadow-xl transition-all hover:bg-gray-50 hover:-translate-y-0.5"
            >
              Start Free Trial
            </Link>
            <Link
              to="/login"
              className="rounded-2xl border-2 border-white/30 px-8 py-4 text-base font-bold text-white transition-all hover:border-white hover:bg-white/10"
            >
              Login →
            </Link>
          </div>
        </div>
      </section>

      {/* ───── SECTION 8: FOOTER ───── */}
      <footer id="contact" className="bg-gray-950 pt-16 pb-8 text-white/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-4">
            {/* brand */}
            <div>
              <Link to="/" className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-sm font-black text-white">S</span>
                <span className="text-lg font-bold text-white">
                  Style<span className="text-emerald-400">Stock</span> PRO
                </span>
              </Link>
              <p className="mt-4 text-sm leading-relaxed text-white/50">
                India&rsquo;s smartest B2B wholesale platform for fashion retailers and boutique owners.
              </p>
              <div className="mt-5 flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-sm transition-colors hover:bg-emerald-600 hover:text-white"
                    title={s.label}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* link groups */}
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <h4 className="text-xs font-bold uppercase tracking-widest text-white/40">{heading}</h4>
                <ul className="mt-4 space-y-3">
                  {links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-sm transition-colors hover:text-emerald-400">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-14 border-t border-white/10 pt-6 text-center text-xs text-white/30">
            © 2025 StyleStock PRO. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
