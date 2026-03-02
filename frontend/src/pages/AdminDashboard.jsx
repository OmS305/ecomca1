import { useState, useEffect, useContext } from 'react';
import { analyticsAPI } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import Card from '../components/Card';
import Badge from '../components/Badge';
import Button from '../components/Button';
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
  const { logout } = useContext(AuthContext);
  const [summary, setSummary] = useState(null);
  const [regionData, setRegionData] = useState(null);
  const [seasonalData, setSeasonalData] = useState(null);
  const [topProducts, setTopProducts] = useState(null);
  const [warehouses, setWarehouses] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const [summaryRes, regionRes, seasonalRes, productsRes, warehouseRes] = await Promise.all([
        analyticsAPI.getDashboardSummary(),
        analyticsAPI.getRegionDemand(),
        analyticsAPI.getSeasonalTrend(),
        analyticsAPI.getTopProducts(),
        analyticsAPI.getWarehouseOverview()
      ]);

      setSummary(summaryRes.data.summary);
      setRegionData(regionRes.data);
      setSeasonalData(seasonalRes.data);
      setTopProducts(productsRes.data);
      setWarehouses(warehouseRes.data);
    } catch (error) {
      console.error('Failed to fetch analytics', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  // Region-wise demand chart data
  const regionChartData = {
    labels: regionData?.data?.map(d => d.city) || [],
    datasets: [
      {
        label: 'Revenue (₹)',
        data: regionData?.data?.map(d => d.revenue) || [],
        backgroundColor: 'rgba(212, 175, 55, 0.8)',
        borderColor: 'rgba(212, 175, 55, 1)',
        borderWidth: 1
      }
    ]
  };

  // Seasonal trend chart data
  const seasonalChartData = {
    labels: seasonalData?.data?.map(d => d.month) || [],
    datasets: [
      {
        label: 'Revenue (₹)',
        data: seasonalData?.data?.map(d => d.revenue) || [],
        borderColor: 'rgba(107, 114, 128, 1)',
        backgroundColor: 'rgba(107, 114, 128, 0.1)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Orders',
        data: seasonalData?.data?.map(d => d.orders) || [],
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
          callback: function(value) {
            return '₹' + (value / 1000).toFixed(0) + 'K';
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
          callback: function(value) {
            return '₹' + (value / 1000).toFixed(0) + 'K';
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

  return (
    <div className="min-h-screen bg-beige-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-bold text-gray-900">Admin Analytics</h1>
          <div className="flex items-center gap-4">
            <Badge variant="gold">Admin Panel</Badge>
            <Button variant="outline" onClick={logout}>Logout</Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
            <p className="text-3xl font-bold text-gray-900">
              ₹{(summary?.totalRevenue / 100000).toFixed(1)}L
            </p>
            <p className="text-xs text-gray-500 mt-2">Last 30 days</p>
          </Card>
          <Card>
            <p className="text-sm text-gray-600 mb-1">Total Orders</p>
            <p className="text-3xl font-bold text-gray-900">{summary?.totalOrders}</p>
            <p className="text-xs text-gray-500 mt-2">Last 30 days</p>
          </Card>
          <Card>
            <p className="text-sm text-gray-600 mb-1">Active Users</p>
            <p className="text-3xl font-bold text-gray-900">{summary?.totalUsers}</p>
            <p className="text-xs text-green-600 mt-2">+{summary?.newUsers} new</p>
          </Card>
          <Card>
            <p className="text-sm text-gray-600 mb-1">Avg Order Value</p>
            <p className="text-3xl font-bold text-gray-900">
              ₹{(summary?.avgOrderValue / 1000).toFixed(1)}K
            </p>
            <p className="text-xs text-gray-500 mt-2">Per transaction</p>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Region-wise Demand */}
          <Card>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Region-wise Demand</h2>
            <div className="h-80">
              <Bar data={regionChartData} options={chartOptions} />
            </div>
          </Card>

          {/* Seasonal Trend */}
          <Card>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Seasonal Trend</h2>
            <div className="h-80">
              <Line data={seasonalChartData} options={lineChartOptions} />
            </div>
            {seasonalData?.insights?.peakMonths?.length > 0 && (
              <div className="mt-4 bg-beige-100 rounded-lg p-3">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Peak Months:</span>{' '}
                  {seasonalData.insights.peakMonths.join(', ')}
                </p>
              </div>
            )}
          </Card>
        </div>

        {/* Top Products & Warehouse Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top 10 Products */}
          <Card>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Top 10 Trending SKUs</h2>
            <div className="space-y-3">
              {topProducts?.data?.map((product) => (
                <div
                  key={product.rank}
                  className="flex items-center justify-between p-3 bg-beige-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gold-400 flex items-center justify-center text-white font-bold text-sm">
                      {product.rank}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{product.productName}</p>
                      <p className="text-xs text-gray-600">
                        {product.quantity} units • {product.orders} orders
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">
                      ₹{(product.revenue / 1000).toFixed(0)}K
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Warehouse Overview */}
          <Card>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Warehouse Inventory</h2>
            <div className="mb-6 grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-sm text-gray-600">Total Capacity</p>
                <p className="text-2xl font-bold text-gray-900">
                  {(warehouses?.summary?.totalCapacity / 1000).toFixed(0)}K
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Current Stock</p>
                <p className="text-2xl font-bold text-gray-900">
                  {(warehouses?.summary?.totalStock / 1000).toFixed(0)}K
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
              {warehouses?.warehouses?.map((wh) => (
                <div key={wh.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-semibold text-gray-900">{wh.name}</p>
                      <p className="text-sm text-gray-600">{wh.location}</p>
                    </div>
                    <Badge
                      variant={
                        wh.status === 'critical' ? 'warning' :
                        wh.status === 'warning' ? 'default' : 'success'
                      }
                    >
                      {wh.utilizationRate}%
                    </Badge>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        wh.status === 'critical' ? 'bg-red-500' :
                        wh.status === 'warning' ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${wh.utilizationRate}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    {wh.currentStock.toLocaleString()} / {wh.capacity.toLocaleString()} units
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
