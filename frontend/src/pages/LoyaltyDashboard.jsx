import { useState, useEffect } from 'react';
import { loyaltyAPI, creditAPI, reorderAPI } from '../services/api';
import Card from '../components/Card';
import Badge from '../components/Badge';
import Button from '../components/Button';

const LoyaltyDashboard = () => {
  const [loyalty, setLoyalty] = useState(null);
  const [credit, setCredit] = useState(null);
  const [reorders, setReorders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [loyaltyRes, creditRes, reorderRes] = await Promise.all([
        loyaltyAPI.getDashboard(),
        creditAPI.getDashboard(),
        reorderAPI.getSuggestions()
      ]);
      
      setLoyalty(loyaltyRes.data);
      setCredit(creditRes.data);
      setReorders(reorderRes.data.suggestions);
    } catch (error) {
      console.error('Failed to fetch data', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReorder = async (productId, quantity) => {
    try {
      await reorderAPI.createReorder({ productId, quantity });
      alert('Reorder placed successfully!');
      fetchData();
    } catch (error) {
      alert('Failed to create reorder');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  const getTierColor = (tier) => {
    const colors = {
      Silver: 'bg-gray-300',
      Gold: 'bg-gold-400',
      Platinum: 'bg-gray-700'
    };
    return colors[tier] || colors.Silver;
  };

  const getUrgencyColor = (urgency) => {
    const colors = {
      high: 'border-red-300 bg-red-50',
      medium: 'border-yellow-300 bg-yellow-50',
      low: 'border-green-300 bg-green-50'
    };
    return colors[urgency] || '';
  };

  return (
    <div className="min-h-screen bg-beige-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-gray-900">CRM & Retention</h1>

        {/* Loyalty Tier Card */}
        <Card className="bg-gradient-to-br from-beige-100 to-white">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {loyalty?.tier} Tier
              </h2>
              <p className="text-gray-600">Annual Purchase Value</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                ₹{(loyalty?.annualPurchaseValue || 0).toLocaleString()}
              </p>
            </div>
            <Badge variant="gold" className={getTierColor(loyalty?.tier)}>
              {loyalty?.tier}
            </Badge>
          </div>

          {/* Progress Bar */}
          {loyalty?.nextTierThreshold && (
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Progress to {loyalty.tier === 'Silver' ? 'Gold' : 'Platinum'}</span>
                <span>{loyalty.progress?.toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-gold-400 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(loyalty.progress, 100)}%` }}
                />
              </div>
              <p className="text-sm text-gray-500 mt-2">
                ₹{((loyalty.nextTierThreshold - loyalty.annualPurchaseValue) / 100000).toFixed(1)}L more to next tier
              </p>
            </div>
          )}

          {/* Benefits */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Your Benefits</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {loyalty?.benefits?.map((benefit, index) => (
                <div key={index} className="flex items-start gap-2">
                  <span className="text-gold-400 mt-1">✓</span>
                  <div>
                    <p className="font-medium text-gray-900">{benefit.name}</p>
                    <p className="text-sm text-gray-600">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Credit Dashboard */}
        <Card>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Credit Dashboard</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Available Credit</p>
              <p className="text-3xl font-bold text-green-600">
                ₹{(credit?.availableCredit || 0).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Used Credit</p>
              <p className="text-3xl font-bold text-gray-900">
                ₹{(credit?.usedCredit || 0).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Credit Score</p>
              <div className="flex items-center gap-3">
                <p className="text-3xl font-bold text-gray-900">{credit?.creditScore}</p>
                <Badge variant={credit?.creditScore >= 700 ? 'success' : 'warning'}>
                  {credit?.creditScore >= 700 ? 'Good' : 'Fair'}
                </Badge>
              </div>
            </div>
          </div>

          {/* Utilization Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Credit Utilization</span>
              <span>{credit?.utilizationRate}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${
                  credit?.utilizationRate > 80 ? 'bg-red-500' : 
                  credit?.utilizationRate > 50 ? 'bg-yellow-500' : 'bg-green-500'
                }`}
                style={{ width: `${credit?.utilizationRate}%` }}
              />
            </div>
          </div>

          {/* Next Due */}
          {credit?.nextDueDate && (
            <div className="bg-beige-100 rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Next Payment Due</p>
                  <p className="text-xl font-bold text-gray-900">
                    ₹{(credit.nextDueAmount || 0).toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Due: {new Date(credit.nextDueDate).toLocaleDateString()}
                  </p>
                </div>
                <Button variant="primary">Pay Now</Button>
              </div>
            </div>
          )}
        </Card>

        {/* Smart Reorder Suggestions */}
        <Card>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Smart Reorder Suggestions</h2>
          
          {reorders.length === 0 ? (
            <p className="text-gray-600 text-center py-8">
              No reorder suggestions at the moment
            </p>
          ) : (
            <div className="space-y-4">
              {reorders.map((item, index) => (
                <div
                  key={index}
                  className={`border-2 rounded-xl p-4 ${getUrgencyColor(item.urgency)}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-gray-900">{item.name}</h3>
                        <Badge variant={
                          item.urgency === 'high' ? 'warning' : 
                          item.urgency === 'medium' ? 'default' : 'success'
                        }>
                          {item.urgency === 'high' ? '🔴 Urgent' : 
                           item.urgency === 'medium' ? '🟡 Soon' : '🟢 Low'}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Last Purchase</p>
                          <p className="font-medium text-gray-900">
                            {new Date(item.lastPurchaseDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600">Est. Depletion</p>
                          <p className="font-medium text-gray-900">
                            {new Date(item.estimatedDepletion).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600">Avg. Quantity</p>
                          <p className="font-medium text-gray-900">{item.avgQuantity} units</p>
                        </div>
                      </div>
                    </div>
                    <div className="ml-6 text-right">
                      <p className="text-2xl font-bold text-gray-900 mb-2">
                        ₹{item.price?.toLocaleString()}
                      </p>
                      <Button
                        variant="primary"
                        onClick={() => handleReorder(item.productId, item.avgQuantity)}
                      >
                        Reorder Now
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default LoyaltyDashboard;
