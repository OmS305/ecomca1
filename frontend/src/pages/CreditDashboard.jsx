import { useEffect, useState } from 'react';
import { creditAPI, reorderAPI } from '../services/api';
import Badge from '../components/Badge';
import Button from '../components/Button';
import Card from '../components/Card';
import BuyerNavbar from '../components/BuyerNavbar';

const formatCurrency = (value) => `Rs. ${Math.round(value || 0).toLocaleString('en-IN')}`;

const formatDate = (value) => {
  if (!value) {
    return 'No payment due';
  }

  return new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

const getScoreMeta = (score = 0) => {
  if (score >= 750) {
    return {
      className: 'bg-emerald-100 text-emerald-700',
      label: 'Excellent',
    };
  }

  if (score >= 700) {
    return {
      className: 'bg-blue-100 text-blue-700',
      label: 'Good',
    };
  }

  return {
    className: 'bg-amber-100 text-amber-700',
    label: 'Fair',
  };
};

const getUrgencyMeta = (urgency) => {
  const urgencyMap = {
    high: {
      badge: '\u{1F534} Urgent',
      className: 'bg-red-100 text-red-700',
    },
    low: {
      badge: '\u{1F7E2} Healthy',
      className: 'bg-emerald-100 text-emerald-700',
    },
    medium: {
      badge: '\u{1F7E1} Soon',
      className: 'bg-amber-100 text-amber-700',
    },
  };

  return urgencyMap[urgency] || urgencyMap.medium;
};

const CreditDashboard = () => {
  const [credit, setCredit] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reorderLoadingId, setReorderLoadingId] = useState('');
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async ({ preserveFeedback = false } = {}) => {
    setLoading(true);

    if (!preserveFeedback) {
      setFeedback(null);
    }

    try {
      const [creditRes, reorderRes] = await Promise.all([
        creditAPI.getDashboard(),
        reorderAPI.getSuggestions(),
      ]);

      setCredit(creditRes.data);
      setSuggestions(reorderRes.data.suggestions || []);
    } catch (error) {
      console.error('Failed to load credit dashboard', error);
      setFeedback({
        message: 'We could not load your credit and reorder data. Please try again.',
        tone: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReorder = async (suggestion) => {
    if (!suggestion.productId) {
      setFeedback({
        message: 'This reorder suggestion is missing a product reference and cannot be placed yet.',
        tone: 'error',
      });
      return;
    }

    setReorderLoadingId(String(suggestion.productId));

    try {
      await reorderAPI.createReorder({
        productId: suggestion.productId,
        quantity: suggestion.avgQuantity,
      });

      await fetchData({ preserveFeedback: true });
      setFeedback({
        message: `${suggestion.name} was added as a fresh reorder request.`,
        tone: 'success',
      });
    } catch (error) {
      console.error('Failed to create reorder', error);
      setFeedback({
        message: 'We could not place that reorder right now. Please try again.',
        tone: 'error',
      });
    } finally {
      setReorderLoadingId('');
    }
  };

  const handlePayNow = () => {
    setFeedback({
      message: 'Pay Now is ready as a placeholder button. Connect it to your payment flow when you are ready.',
      tone: 'info',
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-gray-900"></div>
      </div>
    );
  }

  const scoreMeta = getScoreMeta(credit?.creditScore);
  const utilization = Number(credit?.utilizationRate || 0);
  const feedbackStyles = {
    error: 'border border-red-200 bg-red-50 text-red-700',
    info: 'border border-blue-200 bg-blue-50 text-blue-700',
    success: 'border border-emerald-200 bg-emerald-50 text-emerald-700',
  };

  return (
    <div className="min-h-screen bg-beige-50">
      <BuyerNavbar />

      <main className="mx-auto max-w-7xl space-y-6 px-6 py-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Credit and Smart Reorder</h1>
          <p className="mt-2 text-sm text-gray-600">
            Track buyer credit health and act on restock timing from the same workspace.
          </p>
        </div>

        {feedback && (
          <Card className={feedbackStyles[feedback.tone] || feedbackStyles.info}>
            <p className="text-sm font-medium">{feedback.message}</p>
          </Card>
        )}

        <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <Card className="border border-gray-200 bg-white shadow-lg">
            <div className="mb-8 flex flex-col gap-5">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-gray-400">Credit Dashboard</p>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">Available credit</h2>
                <p className="mt-4 text-5xl font-bold text-emerald-600">
                  {formatCurrency(credit?.availableCredit)}
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-gray-200 bg-beige-50 p-4">
                  <p className="text-sm text-gray-500">Used Credit</p>
                  <p className="mt-3 text-3xl font-bold text-gray-900">
                    {formatCurrency(credit?.usedCredit)}
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-beige-50 p-4">
                  <p className="text-sm text-gray-500">Credit Score</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <p className="text-3xl font-bold text-gray-900">{credit?.creditScore || 0}</p>
                    <Badge className={scoreMeta.className} variant="default">
                      {scoreMeta.label}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <div className="mb-3 flex items-center justify-between text-sm text-gray-600">
                <span>Credit Utilization</span>
                <span>{utilization.toFixed(1)}%</span>
              </div>
              <div className="h-4 overflow-hidden rounded-full bg-gray-200">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ${
                    utilization > 80 ? 'bg-red-500' : utilization > 50 ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${Math.min(utilization, 100)}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl bg-gray-900 p-5 text-white">
              <p className="text-sm text-white/65">Next Payment Due</p>
              <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-3xl font-bold">{formatCurrency(credit?.nextDueAmount)}</p>
                  <p className="mt-2 text-sm text-white/70">{formatDate(credit?.nextDueDate)}</p>
                </div>
                <Button
                  className="bg-white text-gray-900 hover:bg-beige-100"
                  onClick={handlePayNow}
                  variant="primary"
                >
                  Pay Now
                </Button>
              </div>
            </div>
          </Card>

          <Card className="border border-gray-200 bg-white shadow-lg">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Smart Reorder Suggestions</h2>
              <p className="mt-2 text-sm text-gray-500">
                Suggestions are triggered from delivered order history and depletion timing.
              </p>
            </div>

            {suggestions.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-beige-50 p-10 text-center">
                <p className="text-lg font-semibold text-gray-900">No reorder suggestions yet</p>
                <p className="mt-2 text-sm text-gray-600">
                  Once repeat purchase patterns are detected, smart reorder recommendations will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {suggestions.map((suggestion) => {
                  const urgencyMeta = getUrgencyMeta(suggestion.urgency);
                  const suggestionId = String(suggestion.productId || suggestion.name);

                  return (
                    <div
                      key={suggestionId}
                      className="rounded-2xl border border-gray-200 bg-beige-50 p-5"
                    >
                      <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
                        <div className="flex-1">
                          <div className="mb-4 flex flex-wrap items-center gap-3">
                            <h3 className="text-lg font-semibold text-gray-900">{suggestion.name}</h3>
                            <Badge className={urgencyMeta.className} variant="default">
                              {urgencyMeta.badge}
                            </Badge>
                          </div>

                          <div className="grid gap-4 text-sm text-gray-600 md:grid-cols-3">
                            <div>
                              <p className="text-xs uppercase tracking-[0.16em] text-gray-400">Last Purchase</p>
                              <p className="mt-2 font-medium text-gray-900">
                                {formatDate(suggestion.lastPurchaseDate)}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs uppercase tracking-[0.16em] text-gray-400">Est. Depletion</p>
                              <p className="mt-2 font-medium text-gray-900">
                                {formatDate(suggestion.estimatedDepletion)}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs uppercase tracking-[0.16em] text-gray-400">Avg. Quantity</p>
                              <p className="mt-2 font-medium text-gray-900">
                                {suggestion.avgQuantity} units
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="flex min-w-[13rem] flex-col gap-3 xl:items-end">
                          <p className="text-3xl font-bold text-gray-900">
                            {formatCurrency(suggestion.price)}
                          </p>
                          <Button
                            loading={reorderLoadingId === String(suggestion.productId)}
                            onClick={() => handleReorder(suggestion)}
                            variant="primary"
                          >
                            Reorder Now
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        </section>
      </main>
    </div>
  );
};

export default CreditDashboard;
