import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { authAPI, cartAPI, creditAPI, loyaltyAPI } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';
import Badge from '../components/Badge';
import Card from '../components/Card';
import BuyerNavbar from '../components/BuyerNavbar';

const formatCurrency = (value) => `Rs. ${Math.round(value || 0).toLocaleString('en-IN')}`;

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [dashboard, setDashboard] = useState(null);
  const [quickStats, setQuickStats] = useState({
    cartItems: 0,
    creditAvailable: 0,
    loyaltyTier: 'Silver',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    setLoading(true);

    try {
      const [dashboardRes, loyaltyRes, creditRes, cartRes] = await Promise.allSettled([
        authAPI.getDashboard(),
        loyaltyAPI.getDashboard(),
        creditAPI.getDashboard(),
        cartAPI.getCart(),
      ]);

      if (dashboardRes.status !== 'fulfilled') {
        throw dashboardRes.reason;
      }

      setDashboard(dashboardRes.value.data.dashboard);
      setQuickStats({
        cartItems:
          cartRes.status === 'fulfilled' ? cartRes.value.data.cart?.itemCount || 0 : 0,
        creditAvailable:
          creditRes.status === 'fulfilled' ? creditRes.value.data.availableCredit || 0 : 0,
        loyaltyTier:
          loyaltyRes.status === 'fulfilled' ? loyaltyRes.value.data.tier || 'Silver' : 'Silver',
      });
      setError('');
    } catch (fetchError) {
      console.error('Failed to fetch dashboard', fetchError);
      setError('We could not load your buyer dashboard right now. Please refresh and try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-gray-900"></div>
      </div>
    );
  }

  const crm = dashboard?.crm;
  const welcomeGift = crm?.welcomeGift;
  const onboardingProgress = user?.isVerified ? 34 : 0;
  const recommendationReasons = [
    {
      description: `Trending picks are weighted toward wholesale demand moving fastest around ${user?.city || 'your city'}.`,
      title: 'Trending in Your Region',
    },
    {
      description: 'Starter packs focus on entry-friendly assortments that help a new buyer launch with balanced margins.',
      title: 'Starter Pack',
    },
    {
      description: 'Fast moving SKUs are products showing repeat order velocity and stronger sell-through across similar accounts.',
      title: 'Fast Moving SKUs',
    },
  ];

  return (
    <div className="min-h-screen bg-beige-50">
      <BuyerNavbar />

      <main className="mx-auto max-w-7xl space-y-8 px-6 py-8">
        {error && (
          <Card className="border border-red-200 bg-red-50">
            <p className="text-sm font-medium text-red-700">{error}</p>
          </Card>
        )}

        <section className="grid gap-6 xl:grid-cols-[1.45fr_0.95fr]">
          <Card className="overflow-hidden border border-gray-200 bg-gradient-to-br from-white via-beige-50 to-beige-100 shadow-lg">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <Badge variant="default">{user?.city || 'Buyer City'}</Badge>
                  <Badge className="bg-emerald-100 text-emerald-700" variant="default">
                    {crm?.orderCount > 0 ? 'Active Buyer' : 'New Buyer'}
                  </Badge>
                </div>
                <h1 className="text-4xl font-bold tracking-tight text-gray-900">
                  Welcome back, {user?.businessName}
                </h1>
                <p className="mt-3 max-w-2xl text-base leading-7 text-gray-600">
                  Navigate your catalog, build your first assortment faster, and keep a close view
                  on credit, loyalty, and regional demand from one buyer home base.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    className="inline-flex items-center rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800"
                    to="/catalog"
                  >
                    Browse Catalog
                  </Link>
                  <Link
                    className="inline-flex items-center rounded-xl border border-gray-900 px-5 py-3 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-900 hover:text-white"
                    to="/credit"
                  >
                    Open Credit Dashboard
                  </Link>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:w-[24rem]">
                <div className="rounded-2xl border border-gray-200 bg-white/85 p-4">
                  <p className="text-sm text-gray-500">Orders placed</p>
                  <p className="mt-2 text-3xl font-semibold text-gray-900">{crm?.orderCount || 0}</p>
                  <p className="mt-2 text-sm text-gray-500">
                    {crm?.latestOrderDate
                      ? `Last order ${new Date(crm.latestOrderDate).toLocaleDateString()}`
                      : 'First order still pending'}
                  </p>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-white/85 p-4">
                  <p className="text-sm text-gray-500">Account activation</p>
                  <p className="mt-2 text-3xl font-semibold text-gray-900">
                    {crm?.onboardingProgress || onboardingProgress}%
                  </p>
                  <p className="mt-2 text-sm text-gray-500">
                    GST verified and buyer profile ready to transact.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {welcomeGift?.eligible ? (
            <Card className="overflow-hidden border border-gold-400/40 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white shadow-xl">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <Badge className="bg-gold-400 text-gray-900" variant="gold">
                    Welcome Gift
                  </Badge>
                  <h2 className="mt-5 text-3xl font-bold">Rs. 500 first-order credit</h2>
                  <p className="mt-3 text-sm leading-6 text-white/75">
                    Use your launch credit on the opening assortment, place your first order, and
                    move into a fully active buyer profile faster.
                  </p>
                </div>

                <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/50">Credit value</p>
                      <p className="mt-2 text-3xl font-semibold">Rs. {welcomeGift.amount}</p>
                    </div>
                    <p className="text-sm text-white/70">Expires in {welcomeGift.expiresInDays} days</p>
                  </div>
                  <Link
                    className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-medium text-gray-900 transition-colors hover:bg-beige-100"
                    to="/catalog"
                  >
                    Shop First Order
                  </Link>
                </div>
              </div>
            </Card>
          ) : (
            <Card className="border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white">
              <Badge className="bg-emerald-100 text-emerald-700" variant="default">
                Buyer Status
              </Badge>
              <h2 className="mt-5 text-2xl font-bold text-gray-900">Account fully activated</h2>
              <p className="mt-3 text-sm leading-6 text-gray-600">
                Your first order is already on record. Keep momentum going with curated catalog
                picks, retention benefits, and smarter restock timing.
              </p>
              <div className="mt-8 rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-sm text-gray-500">Latest order value</p>
                <p className="mt-2 text-3xl font-semibold text-gray-900">
                  {formatCurrency(crm?.latestOrderValue || 0)}
                </p>
              </div>
            </Card>
          )}
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <Card className="border border-gray-200 bg-white">
            <p className="text-sm text-gray-500">Credit Available</p>
            <p className="mt-3 text-3xl font-bold text-emerald-600">
              {formatCurrency(quickStats.creditAvailable)}
            </p>
          </Card>
          <Card className="border border-gray-200 bg-white">
            <p className="text-sm text-gray-500">Loyalty Tier</p>
            <p className="mt-3 text-3xl font-bold text-gray-900">{quickStats.loyaltyTier}</p>
          </Card>
          <Card className="border border-gray-200 bg-white">
            <p className="text-sm text-gray-500">Cart Items</p>
            <p className="mt-3 text-3xl font-bold text-gray-900">{quickStats.cartItems}</p>
          </Card>
        </section>

        {(crm?.orderCount || 0) === 0 && (
          <Card className="overflow-hidden border border-gold-400/30 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white shadow-xl">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <Badge className="bg-white/10 text-white" variant="default">
                  Onboarding Progress
                </Badge>
                <h2 className="mt-4 text-3xl font-bold tracking-tight">
                  Complete your first buyer milestone
                </h2>
                <p className="mt-3 text-sm leading-6 text-white/75">
                  Your business profile is set up. Browse the catalog, build your first basket, and
                  place your opening wholesale order to unlock repeat-buyer perks.
                </p>
                <div className="mt-6">
                  <div className="mb-2 flex items-center justify-between text-sm text-white/70">
                    <span>Buyer activation</span>
                    <span>{onboardingProgress}% complete</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-gold-400 via-amber-300 to-gold-500 transition-all duration-1000"
                      style={{ width: `${onboardingProgress}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid w-full max-w-3xl gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-emerald-300/30 bg-white/10 p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-white/55">Step 1</p>
                  <p className="mt-3 text-lg font-semibold">{`GST Verified \u2713`}</p>
                  <p className="mt-2 text-sm text-white/70">
                    {user?.isVerified ? 'Verification completed successfully.' : 'Verification pending.'}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-white/55">Step 2</p>
                  <p className="mt-3 text-lg font-semibold">Browse Catalog</p>
                  <Link className="mt-2 inline-flex text-sm font-medium text-gold-400 hover:text-gold-300" to="/catalog">
                    Open catalog
                  </Link>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-white/55">Step 3</p>
                  <p className="mt-3 text-lg font-semibold">Place First Order</p>
                  <p className="mt-2 text-sm text-white/70">
                    Add products to cart and complete checkout to activate buyer history.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        )}

        <section className="grid gap-4 lg:grid-cols-3">
          {recommendationReasons.map((reason) => (
            <Card key={reason.title} className="border border-gray-200 bg-white">
              <p className="text-sm font-semibold text-gray-900">{reason.title}</p>
              <p className="mt-3 text-sm leading-6 text-gray-600">{reason.description}</p>
            </Card>
          ))}
        </section>

        <section>
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Trending in Your Region</h3>
              <p className="mt-2 text-sm text-gray-500">
                Regional demand signals prioritized for {user?.city || 'your city'}.
              </p>
            </div>
            <Badge variant="default">{user?.city || 'Regional View'}</Badge>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {(dashboard?.trending || []).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section>
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-gray-900">Starter Pack</h3>
            <p className="mt-2 text-sm text-gray-500">
              Entry-friendly assortment ideas to help you place a balanced first or next order.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {(dashboard?.recommended || []).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section>
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Fast Moving SKUs</h3>
              <p className="mt-2 text-sm text-gray-500">
                High-velocity items with stronger reorder momentum across the buyer network.
              </p>
            </div>
            <Badge className="bg-red-100 text-red-700" variant="default">
              High demand
            </Badge>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {(dashboard?.fastMoving || []).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
