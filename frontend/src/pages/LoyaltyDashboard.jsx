import { useState, useEffect, useContext } from 'react';
import { loyaltyAPI, creditAPI, reorderAPI } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import Card from '../components/Card';
import Badge from '../components/Badge';
import Button from '../components/Button';
import ConfettiBurst from '../components/ConfettiBurst';

const tierRank = {
  Silver: 1,
  Gold: 2,
  Platinum: 3,
};

const LoyaltyDashboard = () => {
  const { user } = useContext(AuthContext);
  const [loyalty, setLoyalty] = useState(null);
  const [credit, setCredit] = useState(null);
  const [reorders, setReorders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (!user?.id || !loyalty?.tier) {
      return;
    }

    const loyaltyTierKey = `crm-loyalty-tier-${user.id}`;
    const previousTier = localStorage.getItem(loyaltyTierKey);

    if (previousTier && tierRank[loyalty.tier] > tierRank[previousTier]) {
      setShowCelebration(true);
      const timer = window.setTimeout(() => setShowCelebration(false), 3200);
      localStorage.setItem(loyaltyTierKey, loyalty.tier);

      return () => window.clearTimeout(timer);
    }

    localStorage.setItem(loyaltyTierKey, loyalty.tier);
  }, [loyalty?.tier, user?.id]);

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
      alert('Reorder placed successfully.');
      fetchData();
    } catch (error) {
      alert('Failed to create reorder.');
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-gray-900"></div>
      </div>
    );
  }

  const getTierTheme = (tier) => {
    const themes = {
      Silver: {
        badge: 'bg-slate-200 text-slate-700',
        card: 'from-slate-100 via-white to-slate-50',
      },
      Gold: {
        badge: 'bg-gold-400 text-gray-900',
        card: 'from-amber-50 via-white to-beige-100',
      },
      Platinum: {
        badge: 'bg-gray-900 text-white',
        card: 'from-slate-200 via-white to-slate-100',
      },
    };

    return themes[tier] || themes.Silver;
  };

  const getUrgencyColor = (urgency) => {
    const colors = {
      high: 'border-red-300 bg-red-50',
      medium: 'border-yellow-300 bg-yellow-50',
      low: 'border-green-300 bg-green-50',
    };

    return colors[urgency] || '';
  };

  const tierTheme = getTierTheme(loyalty?.tier);

  return (
    <div className="min-h-screen bg-beige-50 p-6">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500">CRM</p>
            <h1 className="text-3xl font-bold text-gray-900">Loyalty and retention</h1>
          </div>
          <p className="text-sm text-gray-500">
            Buyer tiering, credit readiness, and reorder triggers in one place.
          </p>
        </div>

        <Card className={`relative overflow-hidden border border-gray-200 bg-gradient-to-br ${tierTheme.card}`}>
          <ConfettiBurst active={showCelebration} />

          <div className="relative z-10">
            <div className="mb-6 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <Badge className={tierTheme.badge} variant="default">
                    {loyalty?.tier} Tier
                  </Badge>
                  {showCelebration && (
                    <Badge className="bg-emerald-100 text-emerald-700" variant="default">
                      Tier upgraded
                    </Badge>
                  )}
                </div>
                <h2 className="text-3xl font-bold text-gray-900">
                  Annual purchase value
                </h2>
                <p className="mt-3 text-4xl font-bold text-gray-900">
                  Rs. {(loyalty?.annualPurchaseValue || 0).toLocaleString()}
                </p>
                <p className="mt-2 max-w-xl text-sm leading-6 text-gray-600">
                  Every order moves your loyalty status forward with stronger discounts, earlier access, and better service levels.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-gray-200 bg-white/80 p-4">
                  <p className="text-sm text-gray-500">Current tier</p>
                  <p className="mt-2 text-2xl font-semibold text-gray-900">{loyalty?.tier}</p>
                  <p className="mt-1 text-sm text-gray-500">
                    {loyalty?.nextTierThreshold ? 'Next upgrade available' : 'Top tier unlocked'}
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-white/80 p-4">
                  <p className="text-sm text-gray-500">Progress to next tier</p>
                  <p className="mt-2 text-2xl font-semibold text-gray-900">
                    {Math.min(loyalty?.progress || 0, 100).toFixed(1)}%
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    {loyalty?.nextTierThreshold
                      ? `Rs. ${Math.max(loyalty.nextTierThreshold - loyalty.annualPurchaseValue, 0).toLocaleString()} to go`
                      : 'Maximum benefits unlocked'}
                  </p>
                </div>
              </div>
            </div>

            {loyalty?.nextTierThreshold && (
              <div className="mb-8">
                <div className="mb-2 flex justify-between text-sm text-gray-600">
                  <span>Progress to {loyalty.tier === 'Silver' ? 'Gold' : 'Platinum'}</span>
                  <span>{Math.min(loyalty.progress, 100).toFixed(1)}%</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-white">
                  <div
                    className="crm-progress-stripe h-3 rounded-full bg-gradient-to-r from-gray-900 via-gold-400 to-amber-300 transition-all duration-700"
                    style={{ width: `${Math.min(loyalty.progress, 100)}%` }}
                  />
                </div>
              </div>
            )}

            <div>
              <h3 className="mb-3 font-semibold text-gray-900">Your benefits</h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {loyalty?.benefits?.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3 rounded-2xl bg-white/80 p-4">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-700">
                      OK
                    </span>
                    <div>
                      <p className="font-medium text-gray-900">{benefit.name}</p>
                      <p className="text-sm text-gray-600">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Credit dashboard</h2>

          <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <p className="mb-1 text-sm text-gray-600">Available credit</p>
              <p className="text-3xl font-bold text-green-600">
                Rs. {(credit?.availableCredit || 0).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="mb-1 text-sm text-gray-600">Used credit</p>
              <p className="text-3xl font-bold text-gray-900">
                Rs. {(credit?.usedCredit || 0).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="mb-1 text-sm text-gray-600">Credit score</p>
              <div className="flex items-center gap-3">
                <p className="text-3xl font-bold text-gray-900">{credit?.creditScore}</p>
                <Badge variant={credit?.creditScore >= 700 ? 'success' : 'warning'}>
                  {credit?.creditScore >= 700 ? 'Good' : 'Fair'}
                </Badge>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <div className="mb-2 flex justify-between text-sm text-gray-600">
              <span>Credit utilization</span>
              <span>{credit?.utilizationRate}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-gray-200">
              <div
                className={`h-2 rounded-full ${
                  credit?.utilizationRate > 80
                    ? 'bg-red-500'
                    : credit?.utilizationRate > 50
                      ? 'bg-yellow-500'
                      : 'bg-green-500'
                }`}
                style={{ width: `${credit?.utilizationRate}%` }}
              />
            </div>
          </div>

          {credit?.nextDueDate && (
            <div className="rounded-xl bg-beige-100 p-4">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm text-gray-600">Next payment due</p>
                  <p className="text-xl font-bold text-gray-900">
                    Rs. {(credit.nextDueAmount || 0).toLocaleString()}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Due: {new Date(credit.nextDueDate).toLocaleDateString()}
                  </p>
                </div>
                <Button variant="primary">Pay Now</Button>
              </div>
            </div>
          )}
        </Card>

        <Card>
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Smart reorder suggestions</h2>

          {reorders.length === 0 ? (
            <p className="py-8 text-center text-gray-600">
              No reorder suggestions at the moment.
            </p>
          ) : (
            <div className="space-y-4">
              {reorders.map((item, index) => (
                <div
                  key={index}
                  className={`rounded-xl border-2 p-4 ${getUrgencyColor(item.urgency)}`}
                >
                  <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
                    <div className="flex-1">
                      <div className="mb-3 flex flex-wrap items-center gap-3">
                        <h3 className="font-semibold text-gray-900">{item.name}</h3>
                        <Badge
                          variant={
                            item.urgency === 'high'
                              ? 'warning'
                              : item.urgency === 'medium'
                                ? 'default'
                                : 'success'
                          }
                        >
                          {item.urgency === 'high'
                            ? 'Urgent'
                            : item.urgency === 'medium'
                              ? 'Soon'
                              : 'Low risk'}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-3">
                        <div>
                          <p className="text-gray-600">Last purchase</p>
                          <p className="font-medium text-gray-900">
                            {new Date(item.lastPurchaseDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600">Estimated depletion</p>
                          <p className="font-medium text-gray-900">
                            {new Date(item.estimatedDepletion).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600">Average quantity</p>
                          <p className="font-medium text-gray-900">{item.avgQuantity} units</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="mb-2 text-2xl font-bold text-gray-900">
                        Rs. {item.price?.toLocaleString()}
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
