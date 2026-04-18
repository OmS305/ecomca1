import { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';
import AdminShell from '../components/AdminShell';
import Card from '../components/Card';
import Badge from '../components/Badge';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const crmTabs = [
  { key: 'feedback', label: '📝 Feedback Analysis' },
  { key: 'nps', label: '📊 NPS & Satisfaction' },
  { key: 'churn', label: '⚠️ Churn Prevention' },
  { key: 'reviews', label: '⭐ Reviews & Ratings' },
];

/* ═══════════════════ TAB 1: FEEDBACK ═══════════════════ */
const FeedbackTab = () => {
  const categories = [
    { name: 'Payment Issues', count: 312, pct: '31.2%', color: '#ef4444' },
    { name: 'Delivery Delays', count: 228, pct: '22.8%', color: '#f97316' },
    { name: 'Product Quality Mismatch', count: 187, pct: '18.7%', color: '#f59e0b' },
    { name: 'App Navigation Issues', count: 143, pct: '14.3%', color: '#eab308' },
    { name: 'Pricing Complaints', count: 87, pct: '8.7%', color: '#3b82f6' },
    { name: 'Positive Feedback', count: 43, pct: '4.3%', color: '#22c55e' },
  ];

  const chartData = {
    labels: categories.map((c) => c.name),
    datasets: [
      {
        label: 'Reports',
        data: categories.map((c) => c.count),
        backgroundColor: categories.map((c) => c.color),
        borderRadius: 6,
      },
    ],
  };

  const tickets = [
    {
      severity: 'CRITICAL',
      color: 'bg-red-100 text-red-800',
      dot: '🔴',
      id: '#PAY-2024-001',
      title: 'Payment Gateway Unresponsive on Checkout',
      reports: 312,
      reason: '>300 reports in same category',
      team: 'Engineering Team',
      status: 'In Progress',
      statusColor: 'bg-blue-100 text-blue-700',
      action: 'Razorpay integration audit scheduled for Sprint 14',
    },
    {
      severity: 'HIGH',
      color: 'bg-orange-100 text-orange-800',
      dot: '🟠',
      id: '#DEL-2024-018',
      title: 'Delivery Delays in Maharashtra Region',
      reports: 228,
      reason: '>200 reports in same category',
      team: 'Logistics Team',
      status: 'Under Investigation',
      statusColor: 'bg-yellow-100 text-yellow-700',
      action: 'Mumbai warehouse dispatch SLA review initiated',
    },
    {
      severity: 'HIGH',
      color: 'bg-yellow-100 text-yellow-800',
      dot: '🟡',
      id: '#PROD-2024-007',
      title: "Product Images Don't Match Actual Items",
      reports: 187,
      reason: '>150 reports in same category',
      team: 'Supplier Relations',
      status: 'Policy Update Pending',
      statusColor: 'bg-gray-100 text-gray-700',
      action: 'New supplier image verification policy drafted',
    },
  ];

  const flowSteps = [
    'Customer submits feedback',
    'NLP keyword extraction',
    'Category classification',
    'Count threshold check',
    'Auto-ticket generation',
    'Team notification',
    'Resolution tracking',
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-gray-900">Automated Customer Feedback Intelligence</h3>
        <p className="mt-1 text-sm text-gray-500">
          1,000 feedback reports received this month. Automatically categorized and flagged by our analysis system.
        </p>
      </div>

      <Card>
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">Feedback Category Breakdown</h4>
        <div className="h-72">
          <Bar
            data={chartData}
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

      {/* tickets */}
      <div>
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">Auto-Generated Action Tickets</h4>
        <div className="space-y-4">
          {tickets.map((t) => (
            <Card key={t.id} className="border-l-4" style={{ borderLeftColor: t.severity === 'CRITICAL' ? '#ef4444' : t.severity === 'HIGH' && t.dot === '🟠' ? '#f97316' : '#eab308' }}>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span>{t.dot}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${t.color}`}>{t.severity}</span>
                <span className="text-xs font-mono text-gray-400">{t.id}</span>
              </div>
              <h5 className="text-base font-bold text-gray-900">{t.title}</h5>
              <p className="mt-1 text-sm text-gray-500">
                Reports: <span className="font-semibold text-gray-700">{t.reports}</span> · Auto-flagged because: {t.reason}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="text-xs text-gray-500">Assigned to: <span className="font-semibold text-gray-700">{t.team}</span></span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${t.statusColor}`}>{t.status}</span>
              </div>
              <p className="mt-2 text-sm text-emerald-700 bg-emerald-50 rounded-lg px-3 py-2">✅ {t.action}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* flow diagram */}
      <Card>
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">Automated System Flow</h4>
        <div className="flex flex-wrap items-center gap-2">
          {flowSteps.map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <span className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-semibold text-emerald-800 whitespace-nowrap">
                {step}
              </span>
              {i < flowSteps.length - 1 && <span className="text-emerald-400 font-bold">→</span>}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

/* ═══════════════════ TAB 2: NPS ═══════════════════ */
const NPSTab = () => {
  const trendData = {
    labels: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'],
    datasets: [
      {
        label: 'NPS Score',
        data: [48, 52, 55, 61, 64, 67],
        borderColor: '#059669',
        backgroundColor: 'rgba(5,150,105,0.08)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#059669',
        pointRadius: 5,
      },
    ],
  };

  const npsResponses = [
    { stars: 5, text: 'The trend forecasting feature alone is worth it. Predicted festive demand spot on.', buyer: 'Buyer #B-1042, Mumbai', score: 10 },
    { stars: 4, text: 'Good platform, delivery could be faster in Tier 2 cities.', buyer: 'Buyer #B-0887, Nagpur', score: 8 },
    { stars: 2, text: 'Payment failed twice during my last order. Very frustrating.', buyer: 'Buyer #B-1156, Pune', score: 3, flagged: true },
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-gray-900">Net Promoter Score & Satisfaction</h3>

      {/* NPS gauge */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Net Promoter Score</p>
          <div className="mt-4 flex items-center justify-center">
            <div className="flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/30">
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white">
                <span className="text-4xl font-extrabold text-emerald-600">67</span>
              </div>
            </div>
          </div>
          <p className="mt-4 text-lg font-bold text-emerald-600">Excellent 🏆</p>
          <p className="mt-1 text-xs text-gray-400">Industry avg: 45 · Our score: 67</p>
          <p className="mt-3 text-xs text-gray-500">NPS = 54% (Promoters) − 21% (Detractors) = <span className="font-bold text-emerald-600">+67</span></p>
        </Card>

        <Card>
          <h4 className="mb-2 text-sm font-semibold text-gray-500">NPS Breakdown</h4>
          <div className="space-y-4">
            {[
              { label: 'Promoters (9-10)', pct: 54, count: 648, color: 'bg-emerald-500' },
              { label: 'Passives (7-8)', pct: 25, count: 300, color: 'bg-amber-400' },
              { label: 'Detractors (1-6)', pct: 21, count: 252, color: 'bg-red-500' },
            ].map((s) => (
              <div key={s.label}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-700 font-medium">{s.label}</span>
                  <span className="text-gray-500">{s.pct}% · {s.count} buyers</span>
                </div>
                <div className="mt-1 h-3 rounded-full bg-gray-100 overflow-hidden">
                  <div className={`h-full rounded-full ${s.color} transition-all`} style={{ width: `${s.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* trend chart */}
      <Card>
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">NPS Score Trend (Last 6 Months)</h4>
        <div className="h-64">
          <Line
            data={trendData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { display: false } },
              scales: {
                y: { beginAtZero: false, min: 40, max: 75, grid: { color: '#f1f5f9' } },
                x: { grid: { display: false } },
              },
            }}
          />
        </div>
      </Card>

      {/* survey responses */}
      <div>
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">Latest NPS Responses</h4>
        <div className="space-y-4">
          {npsResponses.map((r, i) => (
            <Card key={i} className={r.flagged ? 'border border-red-200' : ''}>
              <div className="flex items-start gap-3">
                <span className="text-lg">{Array.from({ length: r.stars }).map(() => '⭐').join('')}</span>
              </div>
              <p className="mt-2 text-sm text-gray-700 italic">&ldquo;{r.text}&rdquo;</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="text-xs text-gray-400">— {r.buyer}</span>
                <span className="text-xs font-semibold text-gray-500">Score: {r.score}</span>
                {r.flagged && (
                  <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">🔴 Linked to Ticket #PAY-2024-001</span>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════ TAB 3: CHURN ═══════════════════ */
const ChurnTab = () => {
  const atRiskBuyers = [
    { name: 'Kavya Textiles', lastOrder: 'Mar 12', days: 37, spend: '₹2,14,000', risk: '🔴 High', riskColor: 'bg-red-100 text-red-700', action: 'WhatsApp + ₹200 credit' },
    { name: 'Rajesh Fashion', lastOrder: 'Mar 18', days: 31, spend: '₹87,500', risk: '🟠 Medium', riskColor: 'bg-orange-100 text-orange-700', action: 'Email sequence' },
    { name: 'Preethi Boutique', lastOrder: 'Feb 28', days: 49, spend: '₹1,56,000', risk: '🔴 High', riskColor: 'bg-red-100 text-red-700', action: 'Account mgr call' },
    { name: 'Star Collections', lastOrder: 'Mar 25', days: 24, spend: '₹43,000', risk: '🟡 Low', riskColor: 'bg-yellow-100 text-yellow-700', action: 'Email Day 1 sent' },
    { name: 'Meena Enterprises', lastOrder: 'Feb 15', days: 62, spend: '₹3,21,000', risk: '🔴 Critical', riskColor: 'bg-red-100 text-red-800', action: 'Win-back ₹500 offer' },
    { name: 'Trendz & More', lastOrder: 'Mar 30', days: 19, spend: '₹29,000', risk: '🟡 Low', riskColor: 'bg-yellow-100 text-yellow-700', action: 'Monitoring' },
  ];

  const retentionStages = [
    { stage: 'Stage 1', day: 'Day 30', desc: 'Auto WhatsApp message + ₹200 credit offer', rate: '48%' },
    { stage: 'Stage 2', day: 'Day 45', desc: 'Personalized email with their most viewed products', rate: '31% of remaining' },
    { stage: 'Stage 3', day: 'Day 60', desc: 'Account manager personal call + 15% discount', rate: '22% of remaining' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-gray-900">At-Risk Buyer Detection & Automated Retention</h3>
        <p className="mt-1 text-sm text-gray-500">
          Buyers inactive for 30+ days are automatically flagged. Our system triggers a 3-stage retention workflow.
        </p>
      </div>

      {/* at-risk table */}
      <Card>
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">At-Risk Buyers</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left">
                <th className="py-2 font-semibold text-gray-500">Buyer</th>
                <th className="py-2 font-semibold text-gray-500">Last Order</th>
                <th className="py-2 font-semibold text-gray-500">Days Inactive</th>
                <th className="py-2 font-semibold text-gray-500">Total Spend</th>
                <th className="py-2 font-semibold text-gray-500">Risk Level</th>
                <th className="py-2 font-semibold text-gray-500">Action Sent</th>
              </tr>
            </thead>
            <tbody>
              {atRiskBuyers.map((b) => (
                <tr key={b.name} className="border-b border-gray-50 last:border-0">
                  <td className="py-2.5 font-medium text-gray-800">{b.name}</td>
                  <td className="py-2.5 text-gray-600">{b.lastOrder}</td>
                  <td className="py-2.5 text-gray-600">{b.days} days</td>
                  <td className="py-2.5 font-semibold text-gray-700">{b.spend}</td>
                  <td className="py-2.5">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${b.riskColor}`}>{b.risk}</span>
                  </td>
                  <td className="py-2.5 text-gray-600">{b.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'At-Risk This Month', value: '43', sub: 'accounts flagged' },
          { label: 'Successfully Retained', value: '28', sub: '65.1% retention rate' },
          { label: 'Revenue Saved', value: '₹14.3 Lakh', sub: 'From churn prevention' },
          { label: 'Avg Re-engagement', value: '4.2 days', sub: 'After first outreach' },
        ].map((s) => (
          <Card key={s.label} className="text-center">
            <p className="text-2xl font-extrabold text-emerald-600">{s.value}</p>
            <p className="mt-1 text-sm font-semibold text-gray-800">{s.label}</p>
            <p className="text-xs text-gray-400">{s.sub}</p>
          </Card>
        ))}
      </div>

      {/* retention workflow */}
      <div>
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">3-Stage Retention Workflow</h4>
        <div className="space-y-0">
          {retentionStages.map((s, i) => (
            <div key={s.stage} className="relative flex gap-4 pb-8 last:pb-0">
              {i < retentionStages.length - 1 && (
                <div className="absolute left-[19px] top-10 h-full w-0.5 bg-emerald-200" />
              )}
              <div className="relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700 ring-4 ring-white">
                {i + 1}
              </div>
              <Card className="flex-1" hover>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-bold text-gray-900">{s.stage}</span>
                  <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-600">{s.day}</span>
                </div>
                <p className="text-sm text-gray-600">{s.desc}</p>
                <p className="mt-2 text-sm text-emerald-600 font-semibold">Response rate: {s.rate}</p>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════ TAB 4: REVIEWS ═══════════════════ */
const ReviewsTab = () => {
  const ratingDist = [
    { stars: 5, pct: 48 },
    { stars: 4, pct: 28 },
    { stars: 3, pct: 13 },
    { stars: 2, pct: 7 },
    { stars: 1, pct: 4 },
  ];

  const reviews = [
    {
      stars: 5,
      text: 'Bandhani quality was exactly as shown. Will reorder.',
      user: 'Priya M., Pune',
      product: 'Bandhani Kurti Set',
      verified: true,
    },
    {
      stars: 4,
      text: 'Good fabric, slightly different shade than photo.',
      user: 'Arjun K., Delhi',
      product: 'Cotton Palazzo Combo',
      verified: true,
    },
    {
      stars: 2,
      text: 'Embroidery came undone on 3 pieces. Raised complaint.',
      user: 'Sunita R., Bangalore',
      product: 'Embroidered Dupatta',
      verified: true,
      alert: '🔴 Supplier Alert: 2nd quality complaint this month for this SKU',
    },
    {
      stars: 5,
      text: 'Fastest delivery I\'ve seen. Mumbai warehouse rocks.',
      user: 'Deepak S., Mumbai',
      product: 'Rayon Printed Saree',
      verified: true,
    },
  ];

  const topSuppliers = [
    { name: 'Riya Collections', rating: 4.8 },
    { name: 'Mumbai Textiles', rating: 4.7 },
    { name: 'Delhi Designs', rating: 4.6 },
    { name: 'Ahmedabad Mills', rating: 4.5 },
    { name: 'Surat Fabrics', rating: 4.4 },
  ];

  const bottomSuppliers = [
    { name: 'QuickStitch Exports', rating: 3.1, warning: true },
    { name: 'NewWave Fashion', rating: 3.4, warning: false },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-gray-900">Customer Reviews & Supplier Rating System</h3>
        <p className="mt-1 text-sm text-gray-500">
          Every product has public ratings. Supplier scores affect search ranking and subscription tier eligibility.
        </p>
      </div>

      {/* summary bar */}
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: 'Platform Avg Rating', value: '4.2 / 5' },
          { label: 'Total Reviews', value: '8,437' },
          { label: 'Reviews This Month', value: '642' },
          { label: 'Verified Purchase', value: '94%' },
        ].map((s) => (
          <Card key={s.label} className="text-center">
            <p className="text-xl font-extrabold text-emerald-600">{s.value}</p>
            <p className="mt-1 text-xs font-semibold text-gray-500">{s.label}</p>
          </Card>
        ))}
      </div>

      {/* distribution */}
      <Card>
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">Ratings Distribution</h4>
        <div className="space-y-3">
          {ratingDist.map((r) => (
            <div key={r.stars} className="flex items-center gap-3">
              <span className="w-16 text-sm font-medium text-gray-600 text-right">{r.stars} stars</span>
              <div className="flex-1 h-4 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all"
                  style={{ width: `${r.pct}%` }}
                />
              </div>
              <span className="w-12 text-sm font-semibold text-gray-700 text-right">{r.pct}%</span>
            </div>
          ))}
        </div>
      </Card>

      {/* reviews */}
      <div>
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">Recent Reviews</h4>
        <div className="space-y-4">
          {reviews.map((r, i) => (
            <Card key={i} className={r.alert ? 'border border-red-200' : ''}>
              <div className="flex items-center gap-1 text-amber-400 text-sm">
                {Array.from({ length: 5 }).map((_, j) => (
                  <span key={j} className={j < r.stars ? 'text-amber-400' : 'text-gray-200'}>★</span>
                ))}
              </div>
              <p className="mt-2 text-sm text-gray-700">&ldquo;{r.text}&rdquo;</p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-gray-400">
                <span>{r.user}</span>
                {r.verified && <Badge variant="success" className="text-xs py-0">Verified Purchase</Badge>}
                <span>Product: <span className="font-semibold text-gray-600">{r.product}</span></span>
              </div>
              {r.alert && (
                <div className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 font-medium">
                  {r.alert}
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* supplier leaderboard */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">🏆 Top Suppliers</h4>
          <div className="space-y-3">
            {topSuppliers.map((s, i) => (
              <div key={s.name} className="flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700">
                    {i + 1}
                  </span>
                  <span className="font-medium text-gray-800">{s.name}</span>
                </div>
                <span className="font-bold text-emerald-600">{s.rating}⭐</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">⚠️ At-Risk Suppliers</h4>
          <div className="space-y-3">
            {bottomSuppliers.map((s) => (
              <div key={s.name} className={`rounded-xl px-4 py-3 ${s.warning ? 'bg-red-50 border border-red-200' : 'bg-orange-50 border border-orange-200'}`}>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-800">{s.name}</span>
                  <span className={`font-bold ${s.warning ? 'text-red-600' : 'text-orange-600'}`}>{s.rating}⭐</span>
                </div>
                {s.warning && (
                  <p className="mt-2 text-xs text-red-700 font-medium">
                    ⚠️ Supplier below 3.5 rating threshold. Account review scheduled.
                  </p>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ─── MAIN PAGE ─── */
const tabMap = {
  feedback: FeedbackTab,
  nps: NPSTab,
  churn: ChurnTab,
  reviews: ReviewsTab,
};

const CRMDashboard = () => {
  const [activeTab, setActiveTab] = useState('feedback');
  const ActiveTab = tabMap[activeTab];

  return (
    <AdminShell
      title="CRM Intelligence Dashboard"
      subtitle="Feedback analysis, NPS tracking, churn prevention & reviews"
      eyebrow="Customer Relations"
    >
      {/* tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        {crmTabs.map((t) => (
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

      <ActiveTab />
    </AdminShell>
  );
};

export default CRMDashboard;
