import { useState, useEffect } from 'react';
import { analyticsAPI, trendAPI } from '../services/api';
import Card from '../components/Card';
import Badge from '../components/Badge';
import Button from '../components/Button';
import AdminShell from '../components/AdminShell';
import ScmInsightsSection from '../components/ScmInsightsSection';
import RetentionPreviewCard from '../components/RetentionPreviewCard';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

const AdminDashboard = () => {
  const [summary, setSummary] = useState(null);
  const [regionData, setRegionData] = useState(null);
  const [seasonalData, setSeasonalData] = useState(null);
  const [topProducts, setTopProducts] = useState(null);
  const [warehouses, setWarehouses] = useState(null);
  const [trendSignals, setTrendSignals] = useState([]);
  const [churnRiskAccounts, setChurnRiskAccounts] = useState([]);
  const [offerQueue, setOfferQueue] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const [
        summaryRes,
        regionRes,
        seasonalRes,
        productsRes,
        warehouseRes,
        trendsRes,
        churnRiskRes
      ] = await Promise.all([
        analyticsAPI.getDashboardSummary(),
        analyticsAPI.getRegionDemand(),
        analyticsAPI.getSeasonalTrend(),
        analyticsAPI.getTopProducts(),
        analyticsAPI.getWarehouseOverview(),
        trendAPI.getTrending(),
        analyticsAPI.getChurnRisk({ churnDays: 30, limit: 6 })
      ]);

      setSummary(summaryRes.data.summary);
      setRegionData(regionRes.data);
      setSeasonalData(seasonalRes.data);
      setTopProducts(productsRes.data);
      setWarehouses(warehouseRes.data);
      setTrendSignals(trendsRes.data.trends || []);
      setChurnRiskAccounts(churnRiskRes.data.data || []);
    } catch (error) {
      console.error('Failed to fetch analytics', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendOffer = (account) => {
    setOfferQueue((current) => ({
      ...current,
      [account.userId]: true,
    }));
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-gray-900"></div>
      </div>
    );
  }

  const regionChartData = {
    labels: regionData?.data?.map((item) => item.city) || [],
    datasets: [
      {
        label: 'Revenue (Rs.)',
        data: regionData?.data?.map((item) => item.revenue) || [],
        backgroundColor: 'rgba(212, 175, 55, 0.8)',
        borderColor: 'rgba(212, 175, 55, 1)',
        borderWidth: 1
      }
    ]
  };

  const seasonalChartData = {
    labels: seasonalData?.data?.map((item) => item.month) || [],
    datasets: [
      {
        label: 'Revenue (Rs.)',
        data: seasonalData?.data?.map((item) => item.revenue) || [],
        borderColor: 'rgba(107, 114, 128, 1)',
        backgroundColor: 'rgba(107, 114, 128, 0.1)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Orders',
        data: seasonalData?.data?.map((item) => item.orders) || [],
        borderColor: 'rgba(212, 175, 55, 1)',
        backgroundColor: 'rgba(212, 175, 55, 0.1)',
        tension: 0.4,
        fill: true,
        yAxisID: 'y1'
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback(value) {
            return `Rs. ${(value / 1000).toFixed(0)}K`;
          }
        }
      }
    }
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
      }
    },
    scales: {
      y: {
        type: 'linear',
        display: true,
        position: 'left',
        ticks: {
          callback(value) {
            return `Rs. ${(value / 1000).toFixed(0)}K`;
          }
        }
      },
      y1: {
        type: 'linear',
        display: true,
        position: 'right',
        grid: {
          drawOnChartArea: false,
        }
      }
    }
  };

  const getRiskBadge = (riskLevel) => {
    const riskStyles = {
      medium: 'bg-amber-100 text-amber-700',
      high: 'bg-orange-100 text-orange-700',
      critical: 'bg-red-100 text-red-700',
    };

    return riskStyles[riskLevel] || riskStyles.medium;
  };

  return (
    <AdminShell
      actions={(
        <Button onClick={() => {}} variant="outline">
          Export PDF
        </Button>
      )}
      subtitle="Region demand, seasonal movement, warehouse utilization, and retention risk in one workspace."
      title="Admin Panel — Supply Chain & Demand Analytics"
    >
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-5">
          <Card>
            <p className="mb-1 text-sm text-gray-600">Total revenue</p>
            <p className="text-3xl font-bold text-gray-900">
              Rs. {((summary?.totalRevenue || 0) / 100000).toFixed(1)}L
            </p>
            <p className="mt-2 text-xs text-gray-500">Last 30 days</p>
          </Card>
          <Card>
            <p className="mb-1 text-sm text-gray-600">Total orders</p>
            <p className="text-3xl font-bold text-gray-900">{summary?.totalOrders}</p>
            <p className="mt-2 text-xs text-gray-500">Last 30 days</p>
          </Card>
          <Card>
            <p className="mb-1 text-sm text-gray-600">Active users</p>
            <p className="text-3xl font-bold text-gray-900">{summary?.totalUsers}</p>
            <p className="mt-2 text-xs text-green-600">+{summary?.newUsers} new accounts</p>
          </Card>
          <Card>
            <p className="mb-1 text-sm text-gray-600">Average order value</p>
            <p className="text-3xl font-bold text-gray-900">
              Rs. {((summary?.avgOrderValue || 0) / 1000).toFixed(1)}K
            </p>
            <p className="mt-2 text-xs text-gray-500">Per transaction</p>
          </Card>
          <Card className="border border-red-200 bg-gradient-to-br from-red-50 to-white">
            <p className="mb-1 text-sm text-gray-600">Churn risk accounts</p>
            <p className="text-3xl font-bold text-gray-900">{churnRiskAccounts.length}</p>
            <p className="mt-2 text-xs text-red-600">No orders for 30+ days</p>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
          <Card className="border border-gray-200 bg-white shadow-lg">
            <h2 className="mb-6 text-xl font-bold text-gray-900">Region-wise Demand</h2>
            <div className="h-80">
              <Bar data={regionChartData} options={chartOptions} />
            </div>
          </Card>

          <Card className="border border-gray-200 bg-white shadow-lg">
            <h2 className="mb-6 text-xl font-bold text-gray-900">Seasonal Trend</h2>
            <div className="h-80">
              <Line data={seasonalChartData} options={lineChartOptions} />
            </div>
            {seasonalData?.insights?.peakMonths?.length > 0 && (
              <div className="mt-4 rounded-lg bg-beige-100 p-3">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Peak months:</span>{' '}
                  {seasonalData.insights.peakMonths.join(', ')}
                </p>
              </div>
            )}
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
          <Card className="border border-gray-200 bg-white shadow-lg">
            <h2 className="mb-6 text-xl font-bold text-gray-900">Top Products</h2>
            <div className="space-y-3">
              {topProducts?.data?.map((product) => (
                <div
                  key={product.rank}
                  className="flex items-center justify-between rounded-lg bg-beige-50 p-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-400 text-sm font-bold text-white">
                      {product.rank}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{product.productName}</p>
                      <p className="text-xs text-gray-600">
                        {product.quantity} units | {product.orders} orders
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">
                      Rs. {(product.revenue / 1000).toFixed(0)}K
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="border border-gray-200 bg-white shadow-lg">
            <h2 className="mb-6 text-xl font-bold text-gray-900">Warehouse Overview</h2>
            <div className="mb-6 grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-sm text-gray-600">Total capacity</p>
                <p className="text-2xl font-bold text-gray-900">
                  {((warehouses?.summary?.totalCapacity || 0) / 1000).toFixed(0)}K
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Current stock</p>
                <p className="text-2xl font-bold text-gray-900">
                  {((warehouses?.summary?.totalStock || 0) / 1000).toFixed(0)}K
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Utilization</p>
                <p className="text-2xl font-bold text-gray-900">
                  {warehouses?.summary?.avgUtilization}%
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {warehouses?.warehouses?.map((warehouse) => (
                <div key={warehouse.id} className="rounded-lg border border-gray-200 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{warehouse.name}</p>
                      <p className="text-sm text-gray-600">{warehouse.location}</p>
                    </div>
                    <Badge
                      variant={
                        warehouse.status === 'critical'
                          ? 'warning'
                          : warehouse.status === 'warning'
                            ? 'default'
                            : 'success'
                      }
                    >
                      {warehouse.utilizationRate}%
                    </Badge>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-200">
                    <div
                      className={`h-2 rounded-full ${
                        warehouse.status === 'critical'
                          ? 'bg-red-500'
                          : warehouse.status === 'warning'
                            ? 'bg-yellow-500'
                            : 'bg-green-500'
                      }`}
                      style={{ width: `${warehouse.utilizationRate}%` }}
                    />
                  </div>
                  <p className="mt-2 text-xs text-gray-500">
                    {warehouse.currentStock.toLocaleString()} / {warehouse.capacity.toLocaleString()} units
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <ScmInsightsSection
          trends={trendSignals}
          warehouses={warehouses?.warehouses || []}
        />

        <div className="grid grid-cols-1 gap-8 xl:grid-cols-[1.2fr_0.9fr]">
          <Card className="border border-red-100 bg-white shadow-lg">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Churn Risk Watchlist</h2>
                <p className="mt-2 text-sm text-gray-500">
                  Accounts with no order activity in the last 30 days.
                </p>
              </div>
              <Badge className="bg-red-100 text-red-700" variant="default">
                Admin View
              </Badge>
            </div>

            {churnRiskAccounts.length === 0 ? (
              <div className="rounded-2xl bg-beige-50 p-6 text-sm text-gray-600">
                No churn-risk accounts were detected.
              </div>
            ) : (
              <div className="space-y-4">
                {churnRiskAccounts.map((account) => (
                  <div
                    key={account.userId}
                    className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-lg font-semibold text-gray-900">{account.businessName}</h3>
                          <Badge className={getRiskBadge(account.riskLevel)} variant="default">
                            Churn Risk
                          </Badge>
                        </div>
                        <p className="mt-2 text-sm text-gray-600">
                          {account.businessType} in {account.city}
                        </p>
                        <div className="mt-4 grid grid-cols-1 gap-4 text-sm text-gray-600 md:grid-cols-3">
                          <div>
                            <p className="text-xs uppercase tracking-[0.16em] text-gray-400">Last order</p>
                            <p className="mt-1 font-medium text-gray-900">
                              {new Date(account.lastOrderDate).toLocaleDateString()}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs uppercase tracking-[0.16em] text-gray-400">Dormant for</p>
                            <p className="mt-1 font-medium text-gray-900">{account.daysSinceLastOrder} days</p>
                          </div>
                          <div>
                            <p className="text-xs uppercase tracking-[0.16em] text-gray-400">Lifetime spend</p>
                            <p className="mt-1 font-medium text-gray-900">
                              Rs. {account.totalSpend.toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <p className="mt-4 text-sm text-gray-500">
                          Suggested play: {account.recommendedOffer}
                        </p>
                      </div>
                      <div className="flex flex-col gap-3 lg:items-end">
                        <Button
                          variant={offerQueue[account.userId] ? 'secondary' : 'primary'}
                          onClick={() => handleSendOffer(account)}
                        >
                          {offerQueue[account.userId] ? 'Offer queued' : 'Send Offer'}
                        </Button>
                        <span className="text-xs text-gray-400">
                          Mock action only
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Retention Previews</h2>
              <p className="mt-2 text-sm text-gray-500">
                Mock message cards to visualize win-back campaigns before wiring any real delivery flow.
              </p>
            </div>

            <RetentionPreviewCard
              accent="from-red-500 to-orange-400"
              audience="At-risk buyers"
              body="Your top-selling styles are trending again. Reactivate your catalog mix with a win-back credit and quick reorder shortcuts."
              channel="Email"
              cta="Redeem launch offer"
              preheader="Subject: Your next bestseller is waiting in StyleStock PRO"
              title="Win-back campaign"
            />
            <RetentionPreviewCard
              accent="from-gray-900 to-gold-400"
              audience="Dormant accounts"
              body="Complete your restock in two taps. Fresh arrivals in ethnic and western wear are reserved for your region today."
              channel="Push Notification"
              cta="Open catalog"
              preheader="New arrivals matched to your city and buyer profile are live now."
              title="Catalog nudge"
            />
            <RetentionPreviewCard
              accent="from-emerald-500 to-teal-400"
              audience="High-value buyers"
              body="Unlock a private incentive on your next restock order and move closer to the next loyalty tier."
              channel="Email"
              cta="View private offer"
              preheader="Subject: A private incentive has been reserved for your next wholesale order"
              title="VIP retention offer"
            />
          </div>
        </div>
      </div>
    </AdminShell>
  );
};

export default AdminDashboard;
