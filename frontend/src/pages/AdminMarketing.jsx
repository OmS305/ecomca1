import { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import AdminShell from '../components/AdminShell';
import Card from '../components/Card';
import Badge from '../components/Badge';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

/* ─── strategy tab list ─── */
const tabs = [
  { key: 'seo', label: '📈 SEO & Content' },
  { key: 'ads', label: '🔎 Google Ads' },
  { key: 'referral', label: '💬 WhatsApp Referral' },
  { key: 'influencer', label: '📸 Influencer' },
  { key: 'email', label: '📧 Email Drip' },
];

/* ─── STRATEGY 1: SEO ─── */
const SEOStrategy = () => {
  const chartData = {
    labels: ['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6'],
    datasets: [
      {
        label: 'Organic Visitors',
        data: [800, 1900, 3800, 6500, 10200, 15000],
        borderColor: '#059669',
        backgroundColor: 'rgba(5,150,105,0.08)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#059669',
        pointRadius: 5,
      },
    ],
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-xl font-bold text-gray-900">Strategy 1: SEO & Content Marketing</h3>
        <Badge variant="success">Organic</Badge>
      </div>

      <Card>
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">Monthly Organic Traffic Growth</h4>
        <div className="h-72">
          <Line
            data={chartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { display: false } },
              scales: {
                y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
                x: { grid: { display: false } },
              },
            }}
          />
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Target Keywords', value: '48', sub: 'Avg Search Vol: 12,400/mo' },
          { label: 'Domain Authority Growth', value: '+14 pts', sub: 'In 6 months' },
          { label: 'Est. Monthly Cost', value: '₹0', sub: 'Owned media' },
          { label: 'Projected Buyer Signups', value: '340/mo', sub: 'By Month 6' },
        ].map((s) => (
          <Card key={s.label} className="text-center">
            <p className="text-2xl font-extrabold text-emerald-600">{s.value}</p>
            <p className="mt-1 text-sm font-semibold text-gray-800">{s.label}</p>
            <p className="mt-0.5 text-xs text-gray-400">{s.sub}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};

/* ─── STRATEGY 2: GOOGLE ADS ─── */
const GoogleAdsStrategy = () => {
  const adMetrics = [
    ['Monthly Ad Spend', '₹45,000'],
    ['Impressions', '1,80,000'],
    ['Clicks', '3,600'],
    ['Click-Through Rate', '2.0%'],
    ['Signups from Ads', '180'],
    ['Conversion Rate', '5.0%'],
    ['Cost Per Acquisition', '₹250'],
    ['Projected Monthly Revenue', '₹8,10,000'],
  ];

  const kwData = {
    labels: ['wholesale kurti', 'bulk saree online', 'b2b fashion india', 'wholesale clothing supplier', 'boutique stock wholesale'],
    datasets: [
      {
        label: 'Clicks',
        data: [980, 820, 640, 680, 480],
        backgroundColor: ['#059669', '#10b981', '#34d399', '#6ee7b7', '#a7f3d0'],
        borderRadius: 8,
      },
    ],
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-xl font-bold text-gray-900">Strategy 2: Google Ads — Paid Search</h3>
        <Badge variant="warning">Paid</Badge>
      </div>

      {/* ad mockup */}
      <Card className="border border-gray-200">
        <p className="text-xs text-gray-400">Sponsored</p>
        <p className="mt-1 text-sm font-semibold text-emerald-700">stylestock.pro</p>
        <p className="mt-0.5 text-lg font-bold text-blue-800">StyleStock PRO — Wholesale Fashion B2B India</p>
        <p className="mt-1 text-sm text-gray-600">
          Buy bulk kurtas, sarees & more from verified suppliers. BNPL available. Sign up for free today.
        </p>
      </Card>

      {/* metrics table */}
      <Card>
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">Campaign Metrics</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="py-2 text-left font-semibold text-gray-500">Metric</th>
                <th className="py-2 text-right font-semibold text-gray-500">Value</th>
              </tr>
            </thead>
            <tbody>
              {adMetrics.map(([m, v]) => (
                <tr key={m} className="border-b border-gray-50 last:border-0">
                  <td className="py-2.5 text-gray-700">{m}</td>
                  <td className="py-2.5 text-right font-semibold text-gray-900">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* keyword chart */}
      <Card>
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">Top 5 Performing Keywords</h4>
        <div className="h-72">
          <Bar
            data={kwData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              indexAxis: 'y',
              plugins: { legend: { display: false } },
              scales: {
                x: { beginAtZero: true, grid: { color: '#f1f5f9' } },
                y: { grid: { display: false } },
              },
            }}
          />
        </div>
      </Card>
    </div>
  );
};

/* ─── STRATEGY 3: WHATSAPP REFERRAL ─── */
const WhatsAppReferralStrategy = () => (
  <div className="space-y-6">
    <div className="flex flex-wrap items-center gap-3">
      <h3 className="text-xl font-bold text-gray-900">Strategy 3: WhatsApp Referral Program</h3>
      <Badge variant="success">Referral / CRM</Badge>
    </div>

    <Card>
      <p className="text-sm text-gray-600 leading-relaxed">
        Existing buyers share a unique referral link via WhatsApp. When a referred buyer places their first order of ₹5,000+, the referrer earns <span className="font-bold text-emerald-600">500 loyalty points</span>.
      </p>
    </Card>

    {/* WhatsApp bubble mockup */}
    <div className="mx-auto max-w-md">
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white text-sm">💬</span>
          <span className="text-xs font-semibold text-emerald-700">WhatsApp Message</span>
        </div>
        <div className="rounded-xl bg-white p-4 text-sm text-gray-700 leading-relaxed shadow-sm">
          Hey! I&rsquo;ve been using StyleStock PRO for wholesale fashion and it&rsquo;s amazing 🔥<br />
          Use my code <span className="font-bold text-emerald-600">PRIYA200</span> to get ₹500 off your first order!<br />
          Sign up: <span className="text-blue-600 underline">stylestock.pro/ref/PRIYA200</span>
        </div>
        <p className="mt-2 text-right text-xs text-emerald-500">10:32 AM ✓✓</p>
      </div>
    </div>

    {/* stats */}
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {[
        { label: 'Active Referrers', value: '144', sub: '12% participation' },
        { label: 'New Buyers from Referrals', value: '144', sub: 'This month' },
        { label: 'Cost per Acquisition', value: '₹0 cash', sub: '500 pts = ₹50 value' },
        { label: 'Referral Conversion', value: '68%', sub: 'Of shared links' },
        { label: 'Revenue from Referrals', value: '₹6,48,000', sub: '144 × ₹4,500 AOV' },
      ].map((s) => (
        <Card key={s.label} className="text-center">
          <p className="text-xl font-extrabold text-emerald-600">{s.value}</p>
          <p className="mt-1 text-xs font-semibold text-gray-700">{s.label}</p>
          <p className="text-xs text-gray-400">{s.sub}</p>
        </Card>
      ))}
    </div>
  </div>
);

/* ─── STRATEGY 4: INFLUENCER ─── */
const InfluencerStrategy = () => {
  const influencers = [
    { name: '@fashionbybhavna', platform: 'Instagram', followers: '45K', cost: '₹8,000', signups: 38, cpl: '₹210' },
    { name: '@surat_styles', platform: 'Instagram', followers: '28K', cost: '₹5,500', signups: 24, cpl: '₹229' },
    { name: '@theboutiquelady', platform: 'YouTube', followers: '62K', cost: '₹12,000', signups: 52, cpl: '₹230' },
    { name: '@ethnicwear_aditi', platform: 'Instagram', followers: '31K', cost: '₹6,000', signups: 28, cpl: '₹214' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-xl font-bold text-gray-900">Strategy 4: Instagram Micro-Influencer Campaign</h3>
        <Badge className="bg-purple-100 text-purple-800">Social Media</Badge>
      </div>

      {/* IG post mockup */}
      <div className="mx-auto max-w-sm">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center gap-2 px-4 py-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-pink-500 to-amber-400 text-sm text-white">📸</span>
            <span className="text-sm font-semibold text-gray-900">@fashionbybhavna</span>
          </div>
          <div className="flex h-64 items-center justify-center bg-gradient-to-br from-pink-400 via-rose-400 to-amber-400">
            <span className="text-7xl">👗</span>
          </div>
          <div className="px-4 py-3">
            <div className="flex gap-4 text-sm font-semibold text-gray-600">
              <span>❤️ 2,847</span>
              <span>💬 134</span>
              <span>🔁 89</span>
            </div>
            <p className="mt-2 text-sm text-gray-700 leading-relaxed">
              Stocked up for the festive season with <span className="font-semibold text-emerald-600">@StyleStockPRO</span> 🛍️
              Best wholesale prices I&rsquo;ve found online. Use code <span className="font-bold">FASHION15</span> for 15% off!
            </p>
            <p className="mt-1 text-xs text-blue-500">#WholesaleFashion #BoutiqueOwner #StyleStockPRO #FestiveSeason</p>
          </div>
        </div>
      </div>

      {/* influencer table */}
      <Card>
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">Influencer Partnerships</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left">
                <th className="py-2 font-semibold text-gray-500">Influencer</th>
                <th className="py-2 font-semibold text-gray-500">Platform</th>
                <th className="py-2 font-semibold text-gray-500">Followers</th>
                <th className="py-2 font-semibold text-gray-500">Post Cost</th>
                <th className="py-2 font-semibold text-gray-500">Est. Signups</th>
                <th className="py-2 font-semibold text-gray-500">CPL</th>
              </tr>
            </thead>
            <tbody>
              {influencers.map((inf) => (
                <tr key={inf.name} className="border-b border-gray-50 last:border-0">
                  <td className="py-2.5 font-medium text-gray-800">{inf.name}</td>
                  <td className="py-2.5 text-gray-600">{inf.platform}</td>
                  <td className="py-2.5 text-gray-600">{inf.followers}</td>
                  <td className="py-2.5 text-gray-600">{inf.cost}</td>
                  <td className="py-2.5 font-semibold text-emerald-600">{inf.signups}</td>
                  <td className="py-2.5 text-gray-600">{inf.cpl}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-gray-200">
                <td colSpan={3} className="py-2.5 font-semibold text-gray-700">Total</td>
                <td className="py-2.5 font-semibold text-gray-700">₹31,500/mo</td>
                <td className="py-2.5 font-semibold text-emerald-600">142</td>
                <td className="py-2.5 font-semibold text-gray-700">Avg ₹221</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
    </div>
  );
};

/* ─── STRATEGY 5: EMAIL DRIP ─── */
const EmailDripStrategy = () => {
  const emails = [
    {
      day: 'Day 1',
      trigger: 'After signup (no purchase)',
      subject: 'Your StyleStock PRO catalog is ready 🛍️',
      preview: 'See what\'s trending in your region this week...',
      openRate: '42%',
      clickRate: '18%',
    },
    {
      day: 'Day 3',
      trigger: 'Still no purchase',
      subject: '₹500 off your first order — expires in 48 hours ⏰',
      preview: 'We saved you a welcome discount. Here\'s how to use it...',
      openRate: '38%',
      clickRate: '24%',
    },
    {
      day: 'Day 7',
      trigger: 'Still no purchase',
      subject: '5 boutique owners near you ordered these this week',
      preview: 'Social proof from your city. See what\'s selling...',
      openRate: '31%',
      clickRate: '19%',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-xl font-bold text-gray-900">Strategy 5: Automated Email Drip Campaign</h3>
        <Badge className="bg-blue-100 text-blue-800">Email / Automation</Badge>
      </div>

      {/* email timeline */}
      <div className="space-y-0">
        {emails.map((e, i) => (
          <div key={e.day} className="relative flex gap-4 pb-8 last:pb-0">
            {/* vertical line */}
            {i < emails.length - 1 && (
              <div className="absolute left-[19px] top-10 h-full w-0.5 bg-emerald-200" />
            )}
            {/* dot */}
            <div className="relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700 ring-4 ring-white">
              {i + 1}
            </div>
            {/* card */}
            <Card className="flex-1" hover>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-600">{e.day}</span>
                <span className="text-xs text-gray-400">{e.trigger}</span>
              </div>
              <p className="font-bold text-gray-900">📧 {e.subject}</p>
              <p className="mt-1 text-sm text-gray-500 italic">{e.preview}</p>
              <div className="mt-3 flex gap-4">
                <span className="text-sm text-gray-600">Open Rate: <span className="font-bold text-emerald-600">{e.openRate}</span></span>
                <span className="text-sm text-gray-600">Click Rate: <span className="font-bold text-emerald-600">{e.clickRate}</span></span>
              </div>
            </Card>
          </div>
        ))}
      </div>

      {/* stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Registrants Entering Drip', value: '380/mo', sub: 'Inactive after signup' },
          { label: 'Converted to First Purchase', value: '107', sub: '28.2% conversion' },
          { label: 'Revenue from Drip', value: '₹4,81,500', sub: 'Monthly' },
        ].map((s) => (
          <Card key={s.label} className="text-center">
            <p className="text-2xl font-extrabold text-emerald-600">{s.value}</p>
            <p className="mt-1 text-sm font-semibold text-gray-800">{s.label}</p>
            <p className="text-xs text-gray-400">{s.sub}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};

/* ─── ROI SUMMARY ─── */
const ROISummary = () => {
  const roiData = {
    labels: ['SEO', 'Google Ads', 'Referrals', 'Influencers', 'Email Drip'],
    datasets: [
      {
        label: 'New Buyers / Month',
        data: [340, 180, 144, 142, 107],
        backgroundColor: ['#059669', '#10b981', '#34d399', '#6ee7b7', '#a7f3d0'],
        borderRadius: 8,
      },
    ],
  };

  const costData = {
    labels: ['SEO', 'Google Ads', 'Referrals', 'Influencers', 'Email Drip'],
    datasets: [
      {
        label: 'Monthly Cost (₹)',
        data: [0, 45000, 7200, 31500, 8000],
        backgroundColor: ['#f1f5f9', '#fbbf24', '#fb923c', '#a78bfa', '#60a5fa'],
        borderRadius: 8,
      },
    ],
  };

  return (
    <div className="mt-10 space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-xl font-bold text-gray-900">📊 Marketing ROI Summary</h3>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">New Buyers per Strategy</h4>
          <div className="h-64">
            <Bar
              data={roiData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
                  x: { grid: { display: false } },
                },
              }}
            />
          </div>
        </Card>

        <Card>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">Monthly Cost per Strategy</h4>
          <div className="h-64">
            <Bar
              data={costData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
                  x: { grid: { display: false } },
                },
              }}
            />
          </div>
        </Card>
      </div>

      <Card className="bg-emerald-50 border border-emerald-200">
        <div className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-8">
          <div className="text-center">
            <p className="text-3xl font-extrabold text-emerald-700">913</p>
            <p className="text-sm font-semibold text-emerald-600">New Buyers / Month</p>
            <p className="text-xs text-gray-500">From all 5 strategies combined</p>
          </div>
          <div className="hidden h-12 w-px bg-emerald-200 sm:block" />
          <div className="text-center">
            <p className="text-3xl font-extrabold text-gray-700">₹91,700</p>
            <p className="text-sm font-semibold text-gray-600">Total Monthly Spend</p>
            <p className="text-xs text-gray-500">Avg CPA: ₹100 per buyer</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

/* ─── MAIN PAGE ─── */
const strategyMap = {
  seo: SEOStrategy,
  ads: GoogleAdsStrategy,
  referral: WhatsAppReferralStrategy,
  influencer: InfluencerStrategy,
  email: EmailDripStrategy,
};

const AdminMarketing = () => {
  const [activeTab, setActiveTab] = useState('seo');
  const ActiveStrategy = strategyMap[activeTab];

  return (
    <AdminShell
      title="Marketing Strategy Dashboard"
      subtitle="5 acquisition channels with full performance analytics"
      eyebrow="Growth & Marketing"
    >
      {/* tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            type="button"
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
              activeTab === t.key
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <ActiveStrategy />
      <ROISummary />
    </AdminShell>
  );
};

export default AdminMarketing;
