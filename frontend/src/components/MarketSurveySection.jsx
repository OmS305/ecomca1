import { useEffect, useState } from 'react';
import Card from './Card';
import Badge from './Badge';

const surveyPainPoints = [
  {
    label: 'Travel to wholesale markets',
    percentage: 80,
    solution: 'Multi-Warehouse Digital Catalog',
    color: 'from-gray-900 via-gray-800 to-gray-700',
  },
  {
    label: 'No demand prediction tools',
    percentage: 75,
    solution: 'AI Trend Forecasting',
    color: 'from-gold-500 via-amber-400 to-gold-400',
  },
  {
    label: 'No transparent pricing',
    percentage: 70,
    solution: 'Live Margin Display on every product',
    color: 'from-blue-600 via-blue-500 to-cyan-400',
  },
  {
    label: 'Inventory imbalance',
    percentage: 65,
    solution: 'Size Matrix + Smart Reorder',
    color: 'from-emerald-600 via-teal-500 to-emerald-400',
  },
  {
    label: 'Working capital issues',
    percentage: 60,
    solution: 'BNPL Credit System',
    color: 'from-red-600 via-orange-500 to-amber-400',
  }
];

const competitorRows = [
  {
    feature: 'AI Forecasting',
    styleStock: 'Yes',
    indiaMart: 'No',
    tradeIndia: 'No'
  },
  {
    feature: 'Dynamic MOQ',
    styleStock: 'Yes',
    indiaMart: 'No',
    tradeIndia: 'No'
  },
  {
    feature: 'Loyalty Tiers',
    styleStock: 'Yes',
    indiaMart: 'No',
    tradeIndia: 'No'
  },
  {
    feature: 'BNPL',
    styleStock: 'Yes',
    indiaMart: 'No',
    tradeIndia: 'No'
  },
  {
    feature: 'GST Verified Network',
    styleStock: 'Yes',
    indiaMart: 'Partial',
    tradeIndia: 'Partial'
  },
  {
    feature: 'Regional Warehouses',
    styleStock: 'Yes',
    indiaMart: 'No',
    tradeIndia: 'No'
  }
];

const getComparisonCellStyle = (value, highlight = false) => {
  if (highlight) {
    return 'bg-gray-900 text-white';
  }

  if (value === 'Yes') {
    return 'bg-emerald-50 text-emerald-700';
  }

  if (value === 'Partial') {
    return 'bg-amber-50 text-amber-700';
  }

  return 'bg-gray-50 text-gray-500';
};

const MarketSurveySection = () => {
  const [animateBars, setAnimateBars] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setAnimateBars(true);
    }, 120);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-8">
      <Card className="overflow-hidden border border-gray-200 bg-gradient-to-br from-white via-beige-50 to-beige-100 shadow-lg">
        <div className="mb-8 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <Badge className="bg-gray-900 text-white" variant="default">Market Survey</Badge>
              <Badge className="bg-gold-400 text-gray-900" variant="gold">UVP Mapping</Badge>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Pain points converted into product advantages</h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-gray-600">
              Hover each survey bar to reveal how StyleStock PRO converts offline wholesale friction into a digital, data-led operating model.
            </p>
          </div>
          <p className="text-xs uppercase tracking-[0.22em] text-gray-400">
            Internal positioning snapshot
          </p>
        </div>

        <div className="space-y-6">
          {surveyPainPoints.map((item, index) => (
            <div
              key={item.label}
              className="group rounded-[1.5rem] border border-gray-200 bg-white/90 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-base font-semibold text-gray-900">{item.label}</p>
                <p className="text-sm font-semibold text-gray-500">{item.percentage}%</p>
              </div>

              <div className="h-4 overflow-hidden rounded-full bg-gray-100">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${item.color} transition-all duration-1000 ease-out`}
                  style={{
                    width: animateBars ? `${item.percentage}%` : '0%',
                    transitionDelay: `${index * 120}ms`
                  }}
                />
              </div>

              <div className="min-h-[3.25rem] pt-4">
                <span className="inline-flex rounded-full border border-gold-300 bg-gold-50 px-4 py-2 text-sm font-medium text-gray-900 opacity-100 transition-all duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                  StyleStock PRO Solution: {item.solution}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="overflow-hidden border border-gray-200 bg-white shadow-lg">
        <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Competitor comparison</h3>
            <p className="mt-2 text-sm text-gray-500">
              A concise feature comparison showing where StyleStock PRO creates differentiation versus generic B2B listing marketplaces.
            </p>
          </div>
          <Badge className="bg-emerald-100 text-emerald-700" variant="default">
            Strategic UVP table
          </Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-3">
            <thead>
              <tr>
                <th className="px-4 py-3 text-left text-xs uppercase tracking-[0.18em] text-gray-400">
                  Feature
                </th>
                <th className="px-4 py-3 text-left text-xs uppercase tracking-[0.18em] text-gray-400">
                  StyleStock PRO
                </th>
                <th className="px-4 py-3 text-left text-xs uppercase tracking-[0.18em] text-gray-400">
                  IndiaMart
                </th>
                <th className="px-4 py-3 text-left text-xs uppercase tracking-[0.18em] text-gray-400">
                  TradeIndia
                </th>
              </tr>
            </thead>
            <tbody>
              {competitorRows.map((row) => (
                <tr key={row.feature}>
                  <td className="rounded-2xl bg-beige-50 px-4 py-4 font-semibold text-gray-900">
                    {row.feature}
                  </td>
                  <td className={`rounded-2xl px-4 py-4 font-semibold ${getComparisonCellStyle(row.styleStock, true)}`}>
                    {row.styleStock}
                  </td>
                  <td className={`rounded-2xl px-4 py-4 font-medium ${getComparisonCellStyle(row.indiaMart)}`}>
                    {row.indiaMart}
                  </td>
                  <td className={`rounded-2xl px-4 py-4 font-medium ${getComparisonCellStyle(row.tradeIndia)}`}>
                    {row.tradeIndia}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default MarketSurveySection;
