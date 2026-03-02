import { useState, useEffect } from 'react';
import { trendAPI } from '../services/api';
import Card from '../components/Card';
import Badge from '../components/Badge';

const Trends = () => {
  const [trends, setTrends] = useState([]);
  const [filters, setFilters] = useState({ region: '', category: '', minConfidence: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrends();
  }, [filters]);

  const fetchTrends = async () => {
    try {
      const response = await trendAPI.getTrending(filters);
      setTrends(response.data.trends);
    } catch (error) {
      console.error('Failed to fetch trends', error);
    } finally {
      setLoading(false);
    }
  };

  const getTrendBadge = (status) => {
    const badges = {
      hot: { variant: 'warning', icon: '🔥', text: 'Hot' },
      rising: { variant: 'success', icon: '📈', text: 'Rising' },
      stable: { variant: 'default', icon: '➡️', text: 'Stable' },
      declining: { variant: 'default', icon: '📉', text: 'Declining' }
    };
    return badges[status] || badges.stable;
  };

  const getConfidenceColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-gray-600';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-beige-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Trend Forecasting</h1>
          <p className="text-gray-600">AI-powered trend analysis with confidence scoring</p>
        </div>

        {/* Filters */}
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Region</label>
              <select
                value={filters.region}
                onChange={(e) => setFilters({ ...filters, region: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-800"
              >
                <option value="">All Regions</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Chennai">Chennai</option>
                <option value="Kolkata">Kolkata</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-800"
              >
                <option value="">All Categories</option>
                <option value="Ethnic">Ethnic</option>
                <option value="Western">Western</option>
                <option value="Accessories">Accessories</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Min Confidence</label>
              <select
                value={filters.minConfidence}
                onChange={(e) => setFilters({ ...filters, minConfidence: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-800"
              >
                <option value="0">All</option>
                <option value="60">60%+</option>
                <option value="70">70%+</option>
                <option value="80">80%+</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={() => setFilters({ region: '', category: '', minConfidence: 0 })}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </Card>

        {/* Trending Products */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trends.map((trend) => {
            const badge = getTrendBadge(trend.trendStatus);
            return (
              <Card key={trend.id} hover className="relative overflow-hidden">
                {/* Confidence Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <div className="bg-white rounded-full px-3 py-1 shadow-lg">
                    <p className={`text-2xl font-bold ${getConfidenceColor(trend.confidenceScore)}`}>
                      {trend.confidenceScore}%
                    </p>
                    <p className="text-xs text-gray-600 text-center">confidence</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant={badge.variant}>
                        {badge.icon} {badge.text}
                      </Badge>
                      <Badge variant="default">{trend.category}</Badge>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{trend.productName}</h3>
                    <p className="text-sm text-gray-600">{trend.region}</p>
                  </div>

                  {/* Metrics */}
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Sales Growth</span>
                        <span className="font-medium">{trend.metrics.salesGrowth}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${trend.metrics.salesGrowth}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Region Spike</span>
                        <span className="font-medium">{trend.metrics.regionSpike}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${trend.metrics.regionSpike}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Season Factor</span>
                        <span className="font-medium">{trend.metrics.seasonFactor}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gold-400 h-2 rounded-full"
                          style={{ width: `${trend.metrics.seasonFactor}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Growth Stats */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                    <div>
                      <p className="text-xs text-gray-600">Weekly Growth</p>
                      <p className="text-lg font-bold text-green-600">+{trend.weeklyGrowth}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Monthly Growth</p>
                      <p className="text-lg font-bold text-green-600">+{trend.monthlyGrowth}%</p>
                    </div>
                  </div>

                  {/* Predicted Demand */}
                  <div className="bg-beige-100 rounded-lg p-3">
                    <p className="text-xs text-gray-600 mb-1">Predicted Demand (30 days)</p>
                    <p className="text-xl font-bold text-gray-900">
                      {trend.predictedDemand} units
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {trends.length === 0 && (
          <Card>
            <p className="text-center text-gray-600 py-12">
              No trends found matching your filters
            </p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Trends;
