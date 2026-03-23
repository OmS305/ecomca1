import { useState } from 'react';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import Card from '../components/Card';
import Badge from '../components/Badge';
import AdminShell from '../components/AdminShell';
import Input from '../components/Input';

ChartJS.register(ArcElement, Tooltip, Legend);

const COMMISSION_RATE = 0.1;
const BNPL_INTEREST_RATE = 0.015;
const SILVER_PLAN_PRICE = 1999;
const GOLD_PLAN_PRICE = 4999;
const PLATINUM_PLAN_PRICE = 9999;
const FEATURED_SLOT_PRICE = 7500;
const ANALYTICS_SUBSCRIPTION_PRICE = 2999;
const CAC = 450;
const LTV = 230000;
const LTV_CAC_RATIO = 51;
const PAYBACK_PERIOD_MONTHS = 3;

const formatCurrency = (value) => {
  return `Rs. ${Math.round(value).toLocaleString('en-IN')}`;
};

const RevenueModel = () => {
  const [buyers, setBuyers] = useState(1200);
  const [averageOrderValue, setAverageOrderValue] = useState(18000);
  const [bnplUtilization, setBnplUtilization] = useState(34);

  const monthlyGmv = buyers * averageOrderValue;
  const partnerCount = Math.max(40, Math.round(buyers * 0.18));
  const analyticsSubscribers = Math.max(8, Math.round(partnerCount * 0.16));
  const featuredSlotsSold = Math.max(10, Math.round(partnerCount * 0.22));
  const silverPartners = Math.round(partnerCount * 0.55);
  const goldPartners = Math.round(partnerCount * 0.3);
  const platinumPartners = Math.max(1, partnerCount - silverPartners - goldPartners);

  const platformCommissionRevenue = monthlyGmv * COMMISSION_RATE;
  const subscriptionRevenue =
    (silverPartners * SILVER_PLAN_PRICE) +
    (goldPartners * GOLD_PLAN_PRICE) +
    (platinumPartners * PLATINUM_PLAN_PRICE);
  const premiumPlacementRevenue = featuredSlotsSold * FEATURED_SLOT_PRICE;
  const bnplBook = monthlyGmv * (bnplUtilization / 100);
  const creditInterestRevenue = bnplBook * BNPL_INTEREST_RATE;
  const analyticsRevenue = analyticsSubscribers * ANALYTICS_SUBSCRIPTION_PRICE;
  const totalMonthlyRevenue =
    platformCommissionRevenue +
    subscriptionRevenue +
    premiumPlacementRevenue +
    creditInterestRevenue +
    analyticsRevenue;
  const totalAnnualRevenue = totalMonthlyRevenue * 12;

  const donutData = {
    labels: [
      'Platform Commission',
      'Subscription Tiers',
      'Premium Placement',
      'Credit Interest',
      'Data Analytics'
    ],
    datasets: [
      {
        data: [
          platformCommissionRevenue,
          subscriptionRevenue,
          premiumPlacementRevenue,
          creditInterestRevenue,
          analyticsRevenue
        ],
        backgroundColor: [
          '#111827',
          '#d4af37',
          '#0f766e',
          '#dc2626',
          '#1d4ed8'
        ],
        borderColor: '#ffffff',
        borderWidth: 4,
        hoverOffset: 8
      }
    ]
  };

  const donutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '68%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          boxWidth: 10,
          padding: 18,
          color: '#4b5563'
        }
      },
      tooltip: {
        callbacks: {
          label(context) {
            return `${context.label}: ${formatCurrency(context.raw)}`;
          }
        }
      }
    }
  };

  const streamRows = [
    {
      name: 'Platform Commission',
      subtitle: '8-12% per order, modeled at 10%',
      revenue: platformCommissionRevenue,
      badge: 'Core take rate'
    },
    {
      name: 'Subscription Tiers',
      subtitle: 'Silver, Gold, Platinum partner plans',
      revenue: subscriptionRevenue,
      badge: `${partnerCount} active partners`
    },
    {
      name: 'Premium Placement',
      subtitle: 'Featured slot monetization',
      revenue: premiumPlacementRevenue,
      badge: `${featuredSlotsSold} slots sold`
    },
    {
      name: 'Credit Interest',
      subtitle: '1.5% monthly on BNPL usage',
      revenue: creditInterestRevenue,
      badge: `${bnplUtilization}% utilization`
    },
    {
      name: 'Data Analytics',
      subtitle: 'Trend reports at Rs. 2,999 per month',
      revenue: analyticsRevenue,
      badge: `${analyticsSubscribers} subscribers`
    }
  ];

  const subscriptionPlans = [
    {
      name: 'Silver',
      price: SILVER_PLAN_PRICE,
      summary: 'For emerging suppliers building steady regional demand.',
      features: ['Catalog listing access', 'Basic order insights', 'Email support'],
      theme: 'border-slate-200 bg-white'
    },
    {
      name: 'Gold',
      price: GOLD_PLAN_PRICE,
      summary: 'For growth-stage brands scaling repeat wholesale demand.',
      features: ['Priority merchandising', 'Campaign dashboard', 'Preferred support'],
      theme: 'border-gold-300 bg-gradient-to-br from-amber-50 to-white'
    },
    {
      name: 'Platinum',
      price: PLATINUM_PLAN_PRICE,
      summary: 'For strategic supplier partners seeking deeper visibility and insights.',
      features: ['Dedicated category strategy', 'Advanced buyer analytics', 'Top placement access'],
      theme: 'border-gray-900 bg-gradient-to-br from-gray-900 to-gray-800 text-white'
    }
  ];

  return (
    <AdminShell
      eyebrow="Admin Finance"
      subtitle="Transaction take rate, BNPL yield, placement revenue, and analytics subscriptions in one model."
      title="Revenue Model and Monetization Engine"
    >
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-gray-950 via-gray-900 to-slate-800 px-8 py-10 text-white shadow-2xl">
          <div className="flex flex-col gap-8">
            <div className="max-w-3xl">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <Badge className="bg-white/10 text-white" variant="default">Admin only</Badge>
                <Badge className="bg-gold-400 text-gray-900" variant="gold">Revenue Model</Badge>
              </div>
              <h1 className="text-4xl font-bold tracking-tight xl:text-5xl">
                Investor-grade revenue model for StyleStock PRO
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/72">
                A consolidated view of transaction take rate, partner SaaS plans, monetized placement, BNPL yield, and analytics subscriptions.
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.24em] text-white/45">
                Modeling assumption: one active order per buyer per month
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          <Card className="border border-gray-200 bg-white shadow-lg">
            <p className="text-sm text-gray-500">Projected monthly revenue</p>
            <p className="mt-3 text-4xl font-bold text-gray-900">{formatCurrency(totalMonthlyRevenue)}</p>
            <p className="mt-2 text-sm text-emerald-600">Blended multi-stream monetization</p>
          </Card>
          <Card className="border border-gray-200 bg-white shadow-lg">
            <p className="text-sm text-gray-500">Projected annual revenue</p>
            <p className="mt-3 text-4xl font-bold text-gray-900">{formatCurrency(totalAnnualRevenue)}</p>
            <p className="mt-2 text-sm text-gray-500">12-month forward view</p>
          </Card>
          <Card className="border border-gray-200 bg-white shadow-lg">
            <p className="text-sm text-gray-500">Monthly GMV modeled</p>
            <p className="mt-3 text-4xl font-bold text-gray-900">{formatCurrency(monthlyGmv)}</p>
            <p className="mt-2 text-sm text-gray-500">{buyers.toLocaleString('en-IN')} active buyers</p>
          </Card>
          <Card className="border border-gray-200 bg-white shadow-lg">
            <p className="text-sm text-gray-500">BNPL book outstanding</p>
            <p className="mt-3 text-4xl font-bold text-gray-900">{formatCurrency(bnplBook)}</p>
            <p className="mt-2 text-sm text-gray-500">{bnplUtilization}% monthly utilization</p>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-8 xl:grid-cols-[1.05fr_0.95fr]">
          <Card className="border border-gray-200 bg-white shadow-lg">
            <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-gray-500">Revenue Streams</p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">Breakdown by monetization engine</h2>
              </div>
              <Badge className="bg-gray-900 text-white" variant="default">
                Monthly view
              </Badge>
            </div>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.92fr_1.08fr]">
              <div className="relative h-[22rem]">
                <Doughnut data={donutData} options={donutOptions} />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-xs uppercase tracking-[0.18em] text-gray-400">Total Revenue</p>
                    <p className="mt-2 text-3xl font-bold text-gray-900">{formatCurrency(totalMonthlyRevenue)}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                {streamRows.map((stream) => (
                  <div
                    key={stream.name}
                    className="rounded-2xl border border-gray-200 bg-beige-50 p-4"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="font-semibold text-gray-900">{stream.name}</p>
                        <p className="mt-1 text-sm text-gray-500">{stream.subtitle}</p>
                      </div>
                      <Badge variant="default">{stream.badge}</Badge>
                    </div>
                    <p className="mt-4 text-2xl font-bold text-gray-900">{formatCurrency(stream.revenue)}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="border border-gray-200 bg-gradient-to-br from-white to-beige-100 shadow-lg">
            <div className="mb-6">
              <p className="text-sm uppercase tracking-[0.18em] text-gray-500">Revenue Calculator</p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900">Live projection engine</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Adjust buyer count, order value, and BNPL mix to see monthly and annual revenue potential.
              </p>
            </div>

            <div className="space-y-5">
              <Input
                label="Number of Buyers"
                min="0"
                type="number"
                value={buyers}
                onChange={(event) => setBuyers(Number(event.target.value) || 0)}
              />
              <Input
                label="Average Order Value (Rs.)"
                min="0"
                type="number"
                value={averageOrderValue}
                onChange={(event) => setAverageOrderValue(Number(event.target.value) || 0)}
              />
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">BNPL Utilization %</label>
                <input
                  className="w-full accent-gray-900"
                  max="100"
                  min="0"
                  type="range"
                  value={bnplUtilization}
                  onChange={(event) => setBnplUtilization(Number(event.target.value))}
                />
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>0%</span>
                  <span className="font-semibold text-gray-900">{bnplUtilization}%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-gray-900 p-5 text-white">
                <p className="text-sm text-white/70">Projected monthly revenue</p>
                <p className="mt-3 text-3xl font-bold">{formatCurrency(totalMonthlyRevenue)}</p>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">Projected annual revenue</p>
                <p className="mt-3 text-3xl font-bold text-gray-900">{formatCurrency(totalAnnualRevenue)}</p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-5">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-gray-400">Commission revenue</p>
                  <p className="mt-2 text-xl font-semibold text-gray-900">{formatCurrency(platformCommissionRevenue)}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-gray-400">BNPL interest revenue</p>
                  <p className="mt-2 text-xl font-semibold text-gray-900">{formatCurrency(creditInterestRevenue)}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-gray-400">Subscription revenue</p>
                  <p className="mt-2 text-xl font-semibold text-gray-900">{formatCurrency(subscriptionRevenue + analyticsRevenue)}</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-8 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <Card className="border border-gray-200 bg-white shadow-lg">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-gray-500">Subscription Tiers</p>
                  <h2 className="mt-2 text-2xl font-bold text-gray-900">Partner plan pricing</h2>
                </div>
                <Badge className="bg-emerald-100 text-emerald-700" variant="default">
                  SaaS revenue layer
                </Badge>
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                {subscriptionPlans.map((plan) => (
                  <div
                    key={plan.name}
                    className={`rounded-[1.6rem] border p-5 shadow-sm ${plan.theme}`}
                  >
                    <p className="text-sm uppercase tracking-[0.18em] opacity-70">{plan.name}</p>
                    <p className="mt-3 text-3xl font-bold">Rs. {plan.price.toLocaleString('en-IN')}</p>
                    <p className="mt-1 text-sm opacity-70">per month</p>
                    <p className="mt-4 text-sm leading-6 opacity-80">{plan.summary}</p>
                    <div className="mt-5 space-y-3">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-3 text-sm">
                          <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-black/10 text-[10px] font-semibold">
                            +
                          </span>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="border border-gray-200 bg-white shadow-lg">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-gray-500">Premium Placement</p>
                  <h2 className="mt-2 text-2xl font-bold text-gray-900">Featured slot marketplace</h2>
                </div>
                <Badge className="bg-amber-100 text-amber-700" variant="default">
                  Mock UI
                </Badge>
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                <div className="rounded-2xl border border-gold-300 bg-gradient-to-br from-amber-50 to-white p-5">
                  <p className="text-sm uppercase tracking-[0.16em] text-gray-500">Homepage Hero</p>
                  <p className="mt-3 text-3xl font-bold text-gray-900">Rs. 18,000</p>
                  <p className="mt-1 text-sm text-gray-500">per week</p>
                  <p className="mt-4 text-sm leading-6 text-gray-600">
                    Highest visibility inventory placement for key supplier launches.
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                  <p className="text-sm uppercase tracking-[0.16em] text-gray-500">Category Featured</p>
                  <p className="mt-3 text-3xl font-bold text-gray-900">Rs. 7,500</p>
                  <p className="mt-1 text-sm text-gray-500">per month</p>
                  <p className="mt-4 text-sm leading-6 text-gray-600">
                    Sponsored ranking inside kurtas, denim, ethnic, and occasionwear collections.
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-gray-900 p-5 text-white">
                  <p className="text-sm uppercase tracking-[0.16em] text-white/60">Campaign Bundle</p>
                  <p className="mt-3 text-3xl font-bold">Rs. 32,000</p>
                  <p className="mt-1 text-sm text-white/60">per month</p>
                  <p className="mt-4 text-sm leading-6 text-white/75">
                    Homepage, category, and seasonal campaign visibility packaged for large brands.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-[1.6rem] border border-gray-200 bg-beige-50 p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Featured inventory queue</p>
                    <p className="mt-1 text-sm text-gray-500">
                      Mock slot allocation for sponsored supplier placement.
                    </p>
                  </div>
                  <p className="text-sm text-gray-500">{featuredSlotsSold} slots assumed sold this month</p>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {['Festive Ethnic Edit', 'Regional Bestseller Strip', 'New Arrival Spotlight'].map((slot) => (
                    <div key={slot} className="rounded-2xl bg-white p-4 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.16em] text-gray-400">Slot</p>
                      <p className="mt-2 font-semibold text-gray-900">{slot}</p>
                      <p className="mt-2 text-sm text-emerald-600">Booked</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="border border-gray-200 bg-white shadow-lg">
              <div className="mb-6">
                <p className="text-sm uppercase tracking-[0.18em] text-gray-500">Credit Interest</p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">BNPL yield calculator</h2>
              </div>

              <div className="rounded-[1.6rem] bg-gradient-to-br from-gray-900 to-gray-800 p-6 text-white">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-white/65">BNPL amount used</p>
                    <p className="mt-3 text-3xl font-bold">{formatCurrency(bnplBook)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-white/65">Monthly interest at 1.5%</p>
                    <p className="mt-3 text-3xl font-bold">{formatCurrency(creditInterestRevenue)}</p>
                  </div>
                </div>
                <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-gold-400 via-amber-300 to-gold-500"
                    style={{ width: `${Math.min(bnplUtilization, 100)}%` }}
                  />
                </div>
                <p className="mt-3 text-sm text-white/70">
                  Higher BNPL penetration expands gross yield while improving buyer conversion and basket size.
                </p>
              </div>
            </Card>

            <Card className="border border-gray-200 bg-white shadow-lg">
              <div className="mb-6">
                <p className="text-sm uppercase tracking-[0.18em] text-gray-500">Data Analytics</p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">Trend intelligence subscription</h2>
              </div>
              <div className="rounded-[1.6rem] border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Subscription price</p>
                    <p className="mt-3 text-3xl font-bold text-gray-900">Rs. 2,999/month</p>
                  </div>
                  <Badge className="bg-blue-100 text-blue-700" variant="default">
                    {analyticsSubscribers} subscribers
                  </Badge>
                </div>
                <p className="mt-4 text-sm leading-6 text-gray-600">
                  Weekly regional demand signals, price-band movement, and category trend snapshots for brand planning teams.
                </p>
                <div className="mt-6 rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-sm text-gray-500">Projected monthly analytics revenue</p>
                  <p className="mt-2 text-2xl font-bold text-gray-900">{formatCurrency(analyticsRevenue)}</p>
                </div>
              </div>
            </Card>

            <Card className="border border-gray-200 bg-gradient-to-br from-white to-beige-100 shadow-lg">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-gray-500">Unit Economics</p>
                  <h2 className="mt-2 text-2xl font-bold text-gray-900">Efficiency snapshot</h2>
                </div>
                <Badge className="bg-emerald-100 text-emerald-700" variant="default">
                  Healthy profile
                </Badge>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <p className="text-sm text-gray-500">CAC</p>
                  <p className="mt-2 text-3xl font-bold text-gray-900">Rs. {CAC}</p>
                </div>
                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <p className="text-sm text-gray-500">LTV</p>
                  <p className="mt-2 text-3xl font-bold text-gray-900">
                    Rs. {(LTV / 100000).toFixed(1)}L
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <p className="text-sm text-gray-500">LTV:CAC Ratio</p>
                  <p className="mt-2 text-3xl font-bold text-gray-900">{LTV_CAC_RATIO}:1</p>
                </div>
                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <p className="text-sm text-gray-500">Payback Period</p>
                  <p className="mt-2 text-3xl font-bold text-gray-900">{PAYBACK_PERIOD_MONTHS} months</p>
                </div>
              </div>
              <div className="mt-6 rounded-2xl bg-gray-900 p-5 text-white">
                <p className="text-sm text-white/70">
                  Strong unit economics suggest the marketplace can fund growth while layering software and fintech revenue on top of transaction GMV.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AdminShell>
  );
};

export default RevenueModel;
