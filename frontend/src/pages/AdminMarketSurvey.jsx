import { useEffect, useState } from 'react';
import AdminShell from '../components/AdminShell';
import Badge from '../components/Badge';
import Card from '../components/Card';

const surveyResults = [
  {
    label: 'Travel to wholesale markets is time-consuming',
    percentage: 80,
    solution: 'StyleStock PRO solves this with a digital catalog and regional warehouse coverage.',
  },
  {
    label: 'No demand prediction tools',
    percentage: 75,
    solution: 'StyleStock PRO solves this with AI trend forecasting and regional demand signals.',
  },
  {
    label: 'No transparent pricing',
    percentage: 70,
    solution: 'StyleStock PRO solves this with visible price and margin guidance on every product.',
  },
  {
    label: 'Inventory imbalance (wrong sizes/colors)',
    percentage: 65,
    solution: 'StyleStock PRO solves this with smart reorder guidance and assortment support.',
  },
  {
    label: 'Working capital issues',
    percentage: 60,
    solution: 'StyleStock PRO solves this with BNPL credit and payment visibility.',
  },
];

const competitorRows = [
  ['AI Trend Forecasting', true, false, false],
  ['Dynamic MOQ', true, false, false],
  ['Loyalty Tiers', true, false, false],
  ['BNPL Credit', true, false, false],
  ['GST Verified Network', true, true, true],
  ['Regional Warehouses', true, false, false],
];

const getBarClassName = (percentage) => {
  if (percentage >= 75) {
    return 'bg-gradient-to-r from-red-500 to-orange-500';
  }

  if (percentage >= 65) {
    return 'bg-gradient-to-r from-orange-500 to-amber-400';
  }

  return 'bg-gradient-to-r from-amber-400 to-yellow-300';
};

const renderComparisonCell = (value, emphasize = false) => {
  const content = value ? '\u2705' : '\u274C';
  const className = emphasize
    ? 'bg-emerald-600 text-white'
    : value
      ? 'bg-emerald-50 text-emerald-700'
      : 'bg-red-50 text-red-700';

  return (
    <td className={`rounded-2xl px-4 py-4 text-center text-lg font-semibold ${className}`}>
      {content}
    </td>
  );
};

const AdminMarketSurvey = () => {
  const [animateBars, setAnimateBars] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setAnimateBars(true);
    }, 120);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AdminShell
      eyebrow="Admin Research"
      subtitle="Survey pain points, UVP mapping, and competitive positioning for buyer acquisition."
      title="Market Survey and Competitive Positioning"
    >
      <div className="mx-auto max-w-7xl space-y-8">
        <Card className="overflow-hidden border border-gray-200 bg-gradient-to-br from-white via-beige-50 to-beige-100 shadow-lg">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <Badge className="bg-gray-900 text-white" variant="default">
                  Market Survey Results
                </Badge>
                <Badge className="bg-gold-400 text-gray-900" variant="gold">
                  Problem to Solution Map
                </Badge>
              </div>
              <h1 className="text-3xl font-bold text-gray-900">Top wholesale pain points</h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-gray-600">
                Each bar animates on load and reveals how StyleStock PRO addresses the reported
                market friction.
              </p>
            </div>
            <p className="text-xs uppercase tracking-[0.22em] text-gray-400">
              Internal positioning snapshot
            </p>
          </div>

          <div className="space-y-5">
            {surveyResults.map((item, index) => (
              <div
                key={item.label}
                className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-semibold text-gray-900">{item.label}</p>
                  <p className="text-sm font-semibold text-gray-500">{item.percentage}%</p>
                </div>

                <div className="h-4 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ease-out ${getBarClassName(item.percentage)}`}
                    style={{
                      width: animateBars ? `${item.percentage}%` : '0%',
                      transitionDelay: `${index * 120}ms`,
                    }}
                  />
                </div>

                <div className="mt-4">
                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-gray-700 md:hidden">
                    {item.solution}
                  </div>
                  <div className="relative hidden md:block">
                    <div className="pointer-events-none absolute right-0 top-0 z-10 w-80 translate-y-2 rounded-2xl bg-gray-900 p-4 text-sm text-white opacity-0 shadow-xl transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      {item.solution}
                    </div>
                    <p className="text-sm font-medium text-gray-500">
                      Hover to see how StyleStock PRO solves this
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="border border-gray-200 bg-white shadow-lg">
          <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Competitor Comparison Table</h2>
              <p className="mt-2 text-sm text-gray-500">
                Feature-level comparison between StyleStock PRO and generic B2B marketplaces.
              </p>
            </div>
            <Badge className="bg-emerald-100 text-emerald-700" variant="default">
              Green means available
            </Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-3">
              <thead>
                <tr>
                  <th className="px-4 py-3 text-left text-xs uppercase tracking-[0.18em] text-gray-400">
                    Feature
                  </th>
                  <th className="px-4 py-3 text-center text-xs uppercase tracking-[0.18em] text-gray-400">
                    StyleStock PRO
                  </th>
                  <th className="px-4 py-3 text-center text-xs uppercase tracking-[0.18em] text-gray-400">
                    IndiaMart
                  </th>
                  <th className="px-4 py-3 text-center text-xs uppercase tracking-[0.18em] text-gray-400">
                    TradeIndia
                  </th>
                </tr>
              </thead>
              <tbody>
                {competitorRows.map(([feature, styleStock, indiaMart, tradeIndia]) => (
                  <tr key={feature}>
                    <td className="rounded-2xl bg-beige-50 px-4 py-4 font-semibold text-gray-900">
                      {feature}
                    </td>
                    {renderComparisonCell(styleStock, true)}
                    {renderComparisonCell(indiaMart)}
                    {renderComparisonCell(tradeIndia)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AdminShell>
  );
};

export default AdminMarketSurvey;
